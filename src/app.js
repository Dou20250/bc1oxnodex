const express = require('express');
const config = require('./config');

const app = express();
const port = process.env.PORT || 3000;

// Middleware pour parser le JSON
app.use(express.json());

// Importer les routes
const tradeRoutes = require('./api/trade');
const walletRoutes = require('./api/wallet');

// Route de base pour vérifier que le serveur fonctionne
app.get('/', (req, res) => {
  res.send(`Bienvenue sur ${config.project} v${config.version}!`);
});

// Utiliser les routes de l'API
app.use('/trade', tradeRoutes);
app.use('/wallet', walletRoutes);

app.listen(port, () => {
  console.log(`${config.project} listening at http://localhost:${port}`);
});

module.exports = app;