
const User = require('../models/userSchema');

const addUserService = async (userData) => {
    return await User.create(userData);
};

const getAllUserService = async () => {
    return await User.find().select('-password');
};

const getUserService = async (id) => {
    return await User.findById(id).select('-password');
};

const updateUserService = async (id, userData) => {
    return await User.findByIdAndUpdate(
        id,
        userData,
        {
            new: true,
            runValidators: true
        }
    ).select('-password');
};

const deleteUserService = async (id) => {
    return await User.findByIdAndDelete(id);
};

module.exports = {
    addUserService,
    getAllUserService,
    getUserService,
    updateUserService,
    deleteUserService
};
