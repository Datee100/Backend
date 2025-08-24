const express = require('express');
const userController = require('../Controllers/userController')


const router = express.Router();



router.post('/signup', userController.signup);
router.post('/login', userController.login);
router.post('/update-profile', userController.signup);
router.post('/delete-user', userController.signup);
router.get('/users/all', userController.getAllUser);
router.get('/:userId', userController.getSingleUser);





module.exports = router;