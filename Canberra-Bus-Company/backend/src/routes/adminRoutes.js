const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyToken, checkRole } = require('../middleware/authMiddleware');

// Route to get all users
router.get('/users', verifyToken, checkRole('admin'), adminController.manageUsers);

// Route to manage buses
router.post('/manage-buses', verifyToken, checkRole('admin'), adminController.manageBuses);

// Route to get reports
router.get('/reports', verifyToken, checkRole('admin'), adminController.viewReports);

module.exports = router;