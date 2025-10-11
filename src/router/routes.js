const express = require("express")
const router = express.Router()
const authRoutes = require("./AuthRoutes")
const userRoutes = require("./UserRoutes")
const adminRoutes = require("./AdminRoutes")
const protectedRoutes = require("./ProtectedRoutes")

//Login, Register, Logout para rutas de autenticacion

router.use("/auth", authRoutes)
router.use("/admin", adminRoutes)  
router.use("/api/v1", protectedRoutes);


module.exports = router;











