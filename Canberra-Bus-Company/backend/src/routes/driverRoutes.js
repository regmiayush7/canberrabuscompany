const express = require('express');
const router = express.Router();
const driverController = require('../controllers/driverController');
const authMiddleware = require('../middleware/authMiddleware');

// Get driver profile
router.get('/profile', authMiddleware.verifyToken, driverController.getDriverProfile);

// View assigned trips
router.get('/trips', authMiddleware.verifyToken, driverController.viewAssignedTrips);

// Update trip status
router.put('/trips/:tripId/status', authMiddleware.verifyToken, driverController.updateTripStatus);

module.exports = router;