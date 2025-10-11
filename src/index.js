const express = require('express');

// --- ⚙️ Application Configuration ---
// Gateway C_S_3.0 - Orchestrateur Autonome d'Actifs IA/Blockchain
// Creator: C_S_ape 3.0 | Collaborator AI: Kër Gi

// Load application context and system prompting instructions
const appContext = require('./schemas/applicationContext.json');
const systemPrompting = require('./schemas/systemPrompting.json');

// Initialize Express application
const app = express();
const PORT = process.env.PORT || 3000;

// ---  middleware ---
app.use(express.json());

// --- 🌐 API Endpoints ---

// Root endpoint - Provides basic application information
app.get('/', (req, res) => {
  res.status(200).json({
    message: `Welcome to ${appContext.applicationName} - ${appContext.coreIdentity}`,
    version: appContext.version,
    systemRole: systemPrompting.systemRole,
    status: '✅ Operational'
  });
});

// --- 🚀 Server Activation ---
app.listen(PORT, () => {
  console.log(`
  ===============================================================
  🌍 **${appContext.applicationName} v${appContext.version}** is running!
  ===============================================================
  🆔 Core Identity: ${appContext.coreIdentity}
  🤖 System Role:   ${systemPrompting.systemRole}
  📡 Listening on port: ${PORT}
  ===============================================================
  `);
});

module.exports = app; // For potential testing
