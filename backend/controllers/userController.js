import User from '../models/userModels.js'; // Adjust path based on your folder structure
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { sendVerificationEmail } from '../emailVerify/verifyEmail.js'; // Adjust path based on your folder structure    
import { response } from 'express';

// Helper function to generate a 6-digit numeric OTP
const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * @desc    Register a new user & Send OTP
 * @route   POST /api/users/signup
 */
export const registerUser = async (req, res) => {
    try {
        const { firstname, lastname, email, password, phoneno, address, city, zipcode } = req.body;

        // 1. Check if user already exists
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ success: false, message: 'Email is already registered.' });
        }

        // 2. Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Generate OTP and Expiry (Set to 10 minutes from now)
        const otp = generateOTP();
        const otpexpary = new Date(Date.now() + 10 * 60 * 1000); 

        // 4. Create user in the MySQL database
        const newUser = await User.create({
            firstname,
            lastname,
            email,
            password: hashedPassword,
            phoneno,
            address,
            city,
            zipcode,
            otp,
            otpexpary,
            role: 'user' // Default role
        });

        // NOTE: This is where you would trigger your email service (like Nodemailer) 
        // to send the `otp` variable to newUser.email.
        await sendVerificationEmail(newUser.email, newUser.firstname, otp);
        console.log(`📩 OTP for ${email}: ${otp}`); 

        res.status(201).json({
            success: true,
            message: 'Registration initiated successfully. Please verify your email with the OTP sent.',
            userId: newUser.id
        });

        

    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error during signup', error: error.message });
    }
};

/**
 * @desc    Verify OTP for account activation
 * @route   POST /api/users/verify-otp
 */
export const verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;

        // 1. Find user by email
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found.' });
        }

        // 2. Check if already verified
        if (user.isverified) {
            return res.status(400).json({ success: false, message: 'Account is already verified.' });
        }

        // 3. Check if OTP has expired
        if (new Date() > new Date(user.otpexpary)) {
            return res.status(400).json({ success: false, message: 'OTP has expired. Please request a new one.' });
        }

        // 4. Check if OTP matches  
        if (user.otp !== otp) {
            return res.status(400).json({ success: false, message: 'Invalid OTP code.' });
        }

        // 5. Update verification status and clear OTP fields
        user.isverified = true;
        user.otp = null;
        user.otpexpary = null;
        await user.save();

        res.status(200).json({ success: true, message: 'Email verified successfully! You can now log in.' });

    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error during OTP verification', error: error.message });
    }
};

/**
 * @desc    Auth user & get token (Login)
 * @route   POST /api/users/login
 */
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Find user by email
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid email or password.' });
        }

        // 2. Check if email is verified
        if (!user.isverified) {
            return res.status(403).json({ success: false, message: 'Please verify your email before logging in.' });
        }

        // 3. Compare passwords
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid email or password.' });
        }

        // 4. Generate JWT Token
        const token = jwt.sign(
    {
        id: user.id,
        role: user.role
    },
    process.env.JWT_SECRET,
    {
        expiresIn: '30d'
    }
);

        // 5. Update user state to logged in and save token
        user.isloggedin = true;
        user.token = token;
        await user.save();

        // 6. Respond with user info (excluding password)
        res.status(200).json({
            success: true,
            message: 'Logged in successfully.',
            token,
            user: {
                id: user.id,
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email,
                role: user.role,
                profilepic: user.profilepic
            }
        });

    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error during login', error: error.message });
    }
};

/**
 * @desc    Logout user & clear token status
 * @route   POST /api/users/logout
 */
export const logoutUser = async (req, res) => {
    try {
        const { email } = req.body; // Usually retrieved via auth middleware from req.user.email

        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found.' });
        }

        // Clear session fields in database
        user.isloggedin = false;
        user.token = null;
        await user.save();

        res.status(200).json({ success: true, message: 'Logged out successfully.' });

    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error during logout', error: error.message });
    }
};
export const forgotPassword = async (req, res) => {

    try {

        const { email, newPassword } = req.body;

        // Check user
        const user = await User.findOne({
            where: { email }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Hash new password
        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(
            newPassword,
            salt
        );

        // Update password
        user.password = hashedPassword;

        await user.save();

        res.status(200).json({
            success: true,
            message: 'Password reset successful'
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: 'Server Error during password reset',
            error: error.message
        });

    }
};
export const allUsers = async (req, res) => {

    try {

        // Check admin role
        if (req.user.role !== 'admin') {

            return res.status(403).json({
                success: false,
                message: 'Access denied. Admin only.'
            });

        }

        // Get all users
        const users = await User.findAll({

            attributes: {
                exclude: ['password', 'otp', 'token']
            }

        });

        res.status(200).json({
            success: true,
            totalUsers: users.length,
            users
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
export const getUserById = async (req, res) => {

    try {

        // Get ID from params
        const { id } = req.params;

        // Find user by primary key
        const user = await User.findByPk(id, {

            attributes: {
                exclude: ['password', 'otp', 'token']
            }

        });

        // Check user exists
        if (!user) {

            return res.status(404).json({
                success: false,
                message: 'User not found'
            });

        }

        // Success response
        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

