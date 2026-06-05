import express from 'express';
import { 
    registerUser, 
    verifyOTP, 
    loginUser, 
    logoutUser,
    forgotPassword,
    allUsers,
    getUserById
} from '../controllers/userController.js'; // Adjust this path to your controller file


import isAuthenticated from '../middleware/isAuthenticated.js';

import isAdmin from '../middleware/isAdmin.js';

const router = express.Router();

// 1. Sign Up Route
// URL: POST http://localhost:3000/api/users/signup
router.post('/signup', registerUser);

// 2. Verify OTP Route
// URL: POST http://localhost:3000/api/users/verify-otp
router.post('/verify-otp', verifyOTP);

// 3. Login Route
// URL: POST http://localhost:3000/api/users/login
router.post('/login', loginUser);

// 4. Logout Route
// URL: POST http://localhost:3000/api/users/logout
router.post('/logout', logoutUser);

// 5. Forgot Password Route
// URL: POST http://localhost:3000/api/users/forgot-password
router.post('/forgot-password', forgotPassword);


// 6. Get All Users (Admin Only)
// URL: GET http://localhost:3000/api/users/allusers
router.get('/allusers' ,isAuthenticated,isAdmin,allUsers);

// 7. Get User by ID (Admin Only)
// URL: GET http://localhost:3000/api/users/user/:id
router.get('/user/:id', isAuthenticated, isAdmin, getUserById);

export default router;