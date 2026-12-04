const express = require('express');
const router = express.Router();

const { registro, login } = require('../controllers/authController');

// Ruta para registrar usuarios
router.post('/registro', registro);

// Ruta para iniciar sesión
router.post('/login', login);

module.exports = router;