const express = require('express');

const isEnfermeroMiddleware = require('../middleware/enfermeroMiddleware');

const router = express.Router();

router.get('/enfermero-dashboard', isEnfermeroMiddleware, (req, res) => {
  res.json({ message: "Acceso concedido al panel de enfermeros" });
});

module.exports = router;