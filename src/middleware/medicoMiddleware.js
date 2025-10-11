// Middleware para verificar si el usuario es MEDICO
module.exports = function isMedicoMiddleware(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ message: "No autenticado" });
  }

  if (req.user.role !== "MEDICO") {
    return res.status(403).json({ message: "Acceso denegado. Solo médicos" });
  }

  next();
};
