const express = require('express');
const { getUserProfile, updateProfile, searchBuses, bookTicket } = require('../controllers/userController');
const { verifyToken, checkRole } = require('../middleware/authMiddleware');

const router = express.Router();

// Get user profile
router.get('/profile', verifyToken, getUserProfile);

// Update user profile
router.post('/update-profile', verifyToken, updateProfile);

// Search for buses
router.post('/search-buses', verifyToken, searchBuses);

// Book a ticket
router.post('/book-ticket', verifyToken, bookTicket);

module.exports = router;