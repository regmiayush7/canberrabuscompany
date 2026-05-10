const User = require('../models/User');
const Bus = require('../models/Bus');
const Ticket = require('../models/Ticket');

exports.getUserProfile = async (req, res) => {
    const userId = req.userId;

    try {
        const user = await User.findOne({ _id: userId });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({ user });
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving profile', error: error.message || error });
    }
};

exports.updateProfile = async (req, res) => {
    const userId = req.userId;
    const updatedData = req.body;

    delete updatedData.password;
    delete updatedData.role;

    try {
        const user = await User.findByIdAndUpdate(userId, updatedData, { new: true });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({ message: 'Profile updated successfully', user });
    } catch (error) {
        res.status(500).json({ message: 'Error updating profile', error: error.message || error });
    }
};

exports.searchBuses = async (req, res) => {
    const { source, destination, date } = req.body;

    try {
        const buses = await Bus.find({
            ...(source ? { source } : {}),
            ...(destination ? { destination } : {}),
            ...(date ? { date } : {})
        });

        res.json({ buses });
    } catch (error) {
        res.status(500).json({ message: 'Error searching buses', error: error.message || error });
    }
};

exports.bookTicket = async (req, res) => {
    const { scheduleId, seatNumber } = req.body;
    const userId = req.userId;

    if (!scheduleId || !seatNumber) {
        return res.status(400).json({ message: 'scheduleId and seatNumber are required' });
    }

    try {
        const booking = new Ticket({
            booking_id: new Date().getTime().toString(),
            user_id: userId,
            schedule_id: scheduleId,
            seat_number: seatNumber,
            booking_status: 'pending',
            payment_status: 'unpaid'
        });

        await booking.save();

        res.status(201).json({ message: 'Ticket booked successfully', booking });
    } catch (error) {
        res.status(500).json({ message: 'Error booking ticket', error: error.message || error });
    }
};