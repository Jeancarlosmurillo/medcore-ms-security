const express = require('express');

const isMedicoMiddleware = require('../middleware/medicoMiddleware');


const router = express.Router();

// Ruta solo para médicos
router.get('/medico-dashboard', isMedicoMiddleware, (req, res) => {
  res.json({ message: "Acceso concedido al panel de médicos" });
});

module.exports = router;
