const UserController = require('./controllers/userController')
const express = require("express")
const router = express.Router()

router.post('/user',UserController.CreateUser)
router.get('/user-get',UserController.getUser)
router.get('/user/:id',UserController.getUserByID)
router.get('/user',UserController.getUserById)
router.put('/user/:id',UserController.updateUser)
router.delete('/user/:id',UserController.deleteUser)

module.exports = router