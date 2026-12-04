
require('dotenv').config();

const userRoutes = require('./routes/userRoutes');
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const app = express();
const errorMiddleware = require('./middleware/errorMiddleware');

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/users', userRoutes);
app.use(errorMiddleware);

// MongoDB connection
connectDB();

// Test route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'User Management API is running'
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
