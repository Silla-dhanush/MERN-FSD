
const {
    addUserService,
    getAllUserService,
    getUserService,
    updateUserService,
    deleteUserService
} = require('../services/userServices')

const addUser = async (req, res, next) => {
    try {
        const user = await addUserService(req.body);

        const result = user.toObject();
        delete result.password;

        res.status(201).json({
            message: "Registration successfully",
            user: result
        });
    } catch (error) {
        next(error);
    }
};

const getAlluser = async (req, res, next) => {
    try {
        const users = await getAllUserService();

        res.status(200).json({
            message: "Fetched all details",
            users
        });
    } catch (error) {
        next(error);
    }
};

const getUser = async (req, res, next) => {
    try {
        const user = await getUserService(req.params.id);

        if (!user) {
            const error = new Error("User not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            message: "Fetched user details",
            user
        });
    } catch (error) {
        next(error);
    }
};

const updateUser = async (req, res, next) => {
    try {
        const user = await updateUserService(
            req.params.id,
            req.body
        );

        if (!user) {
            const error = new Error("User not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            message: "Updated successfully",
            user
        });
    } catch (error) {
        next(error);
    }
};

const deleteUser = async (req, res, next) => {
    try {
        const user = await deleteUserService(req.params.id);

        if (!user) {
            const error = new Error("User not found");
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            message: "User deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    addUser,
    getAlluser,
    getUser,
    updateUser,
    deleteUser
};
