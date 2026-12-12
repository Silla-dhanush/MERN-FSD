const express = require('express')

const router = express.Router()

const { addUser, getAlluser, getUser, updateUser, deleteUser } = require('../controllers/userContoller')
const { validateUser } = require('../middleware/validateuserMiddleware')

router.post('/', validateUser, addUser);
router.get('/', validateUser, getAlluser);
router.get('/:id', getUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router
