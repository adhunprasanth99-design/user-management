const express = require('express');
const router = express.Router();

const {
    registerUser,
    loginUser,
    getAllUsers,
    getSingleUser,
    updateUser,
    deleteUser
} = require('../controllers/userController');

const { protect } = require('../middleware/authMiddleware');

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected routes
router.get('/all', protect, getAllUsers);

// Get Single User
router.get('/:id', protect, getSingleUser);
module.exports = router;

// Update User
router.put('/:id', protect, updateUser);

// Delete User
router.delete('/:id', protect, deleteUser);