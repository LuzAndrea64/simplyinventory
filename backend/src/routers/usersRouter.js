const express = require('express');
const ctrl = require('../controllers/usersController');
const { validateLogin, validateSignup, validateUserId, validateUserUpdate } = require('../middleware/validation');

const router = express.Router();

router.get('/list', ctrl.listUsers);
router.post('/login', validateLogin, ctrl.login);
router.post('/signup', validateSignup, ctrl.signup);
router.get('/get/:id', validateUserId, ctrl.getUser);
router.post('/create', ctrl.createUser);
router.put('/update/:id', validateUserId, validateUserUpdate, ctrl.updateUser);
router.delete('/delete/:id', validateUserId, ctrl.deleteUser);

module.exports = router;
