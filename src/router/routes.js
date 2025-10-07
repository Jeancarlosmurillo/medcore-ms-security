const express = require("express")
const router = express.Router()
const authRoutes = require("./AuthRoutes")
const userRoutes = require("./UserRoutes")
const adminRoutes = require("./AdminRoutes")
const patientRoutes = require("./patientRoutes");
//Login, Register, Logout para rutas de autenticacion

router.use("/auth", authRoutes)
//router.use("/users", userRoutes
router.use("/admin", adminRoutes)  
router.use("/patients", patientRoutes); 
module.exports = router;











