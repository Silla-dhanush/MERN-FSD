const User = require('../models/userSchema')

const addUser = async (req, res) => {

    try {
        const { name, email, password, age, role } = req.body

        const users = User.create({
            name,
            email,
            password,
            age,
            role
        })

        return res.status(200).json({
            message: "registration succesfully",
            users
        })
    } catch (error) {
        return res.status(404).json({
            message: "registration failed"
        })
    }
}

const getAlluser = (req, res) => {

    try {

        const users = User.find()

        return res.status(200).json({
            message: "fetched all details",
            users
        })
    } catch (err) {

        return res.status(404).json({
            message: "failed to fetch"
        })
    }
}

const getUser = (req, res) => {

    try {

        const { id } = req.params

        const users = User.findOne(id)

        return res.status(200).json({
            message: "fetched all details",
            users
        })
    } catch (err) {

        return res.status(404).json({
            message: "failed to fetch"
        })
    }
}

const updateUser = async (req, res) => {

    try {
        const { id } = req.params

        const updatedUser = await User.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        ).select('-password');

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "updated successfully",
            user : updateUser
        })
    } catch (error) {

        return res.status(500).json({
            message : "updated declained"
        })
    }
}

const deleteUser = async (req, res) => {
    try {

        const userId = req.params.id;
        const deletedUser = await User.findByIdAndDelete(userId);

        if (!deletedUser) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        return res.status(200).json({
            message: "User deleted successfully"
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}

module.exports = { addUser, getAlluser, getUser, updateUser, deleteUser }