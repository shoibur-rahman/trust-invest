'use strict';

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    profile: {
        firstName: { type: String, required: true },
        lastName: { type: String, required: true },
        age: { type: Number, required: true },
        address: { type: String, required: true }
    },
    kycVerified: { type: Boolean, default: false },
    userType: { type: String, enum: ['admin', 'user', 'investor'], required: true }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);