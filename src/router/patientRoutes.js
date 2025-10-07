const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patientController');
const authMiddleware = require("../middleware/authMiddleware");
const isAdminMiddleware = require("../middleware/adminMiddleware");

// router.post('/createpatient')
router.get('/', authMiddleware, patientController.getAllPatients);
router.get('/:id', authMiddleware, patientController.getPatientById);
router.put('/:id', authMiddleware, patientController.updatePatient);
router.patch('/:id/state', authMiddleware, isAdminMiddleware, patientController.updatePatientState);

module.exports = router;