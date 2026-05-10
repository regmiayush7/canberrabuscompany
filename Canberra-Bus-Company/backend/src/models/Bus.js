const mongoose = require('mongoose');

const busSchema = new mongoose.Schema({
    bus_id: {
        type: String,
        required: true,
        unique: true
    },
    bus_number: {
        type: String,
        required: true
    },
    bus_type: {
        type: String,
        required: true
    },
    total_seats: {
        type: Number,
        required: true
    },
    driver_id: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'active'
    }
});

// Method to find a bus by its ID
busSchema.statics.findBusById = function(bus_id) {
    return this.findOne({ bus_id });
};

// Method to update bus status
busSchema.methods.updateStatus = function(status) {
    this.status = status;
    return this.save();
};

// Method to get all buses
busSchema.statics.getAllBuses = function() {
    return this.find();
};

const Bus = mongoose.model('Bus', busSchema);

module.exports = Bus;