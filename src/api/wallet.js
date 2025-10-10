const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');

// Définition de la route pour le sweeping de clé privée
router.post('/sweep_broadcast', walletController.sweepAndBroadcast);

module.exports = router;