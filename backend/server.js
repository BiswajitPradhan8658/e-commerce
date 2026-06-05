import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './database/db.js';
import userRoutes from './routes/userRoutes.js';
import paymentRoutes from './routes/paymentRoute.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/payments', paymentRoutes);
app.get('/', (req, res) => {
    res.send('API is running and connected to MySQL!');
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Database connection failed:", error);
    }
};

startServer();