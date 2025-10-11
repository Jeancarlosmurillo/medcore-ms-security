const express = require('express');
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Ruta protegida por JWT
router.get('/protected-route', authMiddleware, (req, res) => {
  res.json({ message: "Acceso permitido" });
});

module.exports = router;
