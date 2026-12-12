const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },

    password: {
        type: String,
        required: true,
        minlength: 8
    },

    age: {
        type: Number,
        required: true
    },

    role: {
        type: String,
        default: 'USER'
    }
});

const User = mongoose.model('User', UserSchema);

module.exports = User;