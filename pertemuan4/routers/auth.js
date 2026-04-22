const express = require('express');
const ControllerAuth = require('../controllers/Controller.Auth');
const router = express.Router();

router.post('/register', ControllerAuth.register)
router.post('/login', ControllerAuth.login)

module.exports = router