const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    user_id: {
        type: String,
        required: true,
        unique: true
    },
    full_name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['Passenger', 'Driver', 'Admin'],
        default: 'Passenger'
    },
    address: {
        type: String,
        required: true
    }
});

// Method to find user by email
userSchema.statics.findByEmail = function(email) {
    return this.findOne({ email });
};

// Method to create a new user
userSchema.statics.createUser = function(userData) {
    const user = new this(userData);
    return user.save();
};

// Method to update user profile
userSchema.methods.updateProfile = function(updateData) {
    Object.assign(this, updateData);
    return this.save();
};

const User = mongoose.model('User', userSchema);

module.exports = User;