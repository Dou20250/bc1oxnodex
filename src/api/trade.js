const express = require('express');
const router = express.Router();
const tradeController = require('../controllers/tradeController');

// Définition de la route pour l'exécution de la conversion
router.post('/execute', tradeController.executeConversion);

module.exports = router;