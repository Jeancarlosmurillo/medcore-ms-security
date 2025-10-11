// Middleware para verificar si el usuario es ENFERMERO
module.exports = function isEnfermeroMiddleware(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ message: "No autenticado" });
  }

  if (req.user.role !== "ENFERMERO") {
    return res.status(403).json({ message: "Acceso denegado. Solo enfermeros" });
  }

  next();
};