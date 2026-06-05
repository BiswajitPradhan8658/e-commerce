import jwt from 'jsonwebtoken';
import User from '../models/userModels.js';

const isAuthenticated = async (req, res, next) => {

    try {

        // Get authorization header
        const authHeader = req.headers.authorization;

        // Check token exists
        if (!authHeader || !authHeader.startsWith('Bearer ')) {

            return res.status(401).json({
                success: false,
                message: 'No token provided'
            });

        }

        // Extract token
        const token = authHeader.split(' ')[1];

        // Verify JWT
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Find user
        const user = await User.findByPk(decoded.id);

        if (!user) {

            return res.status(404).json({
                success: false,
                message: 'User not found'
            });

        }

        // Attach user to request
        req.user = user;

        next();

    } catch (error) {

        console.log(error);

        return res.status(401).json({
            success: false,
            message: 'Unauthorized access'
        });

    }
};

export default isAuthenticated;