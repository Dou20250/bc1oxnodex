const config = require('../config');

/**
 * Gère une demande de conversion de BTC en monnaie fiduciaire.
 * Simule les étapes de vérification de conformité.
 */
const executeConversion = (req, res) => {
  const {
    UserID,
    SourceWalletID,
    AmountBTC,
    TargetCurrency,
    DestinationAccount,
    SecurityToken,
  } = req.body;

  // 1. **AUTH**: Vérification du SecurityToken (MFA) - Simulation
  if (!SecurityToken || SecurityToken !== 'valid_mfa_token') {
    return res.status(401).json({ error: 'Authentication failed: Invalid MFA token.' });
  }

  // 2. **KYC_CHECK**: Vérification du niveau KYC de l'utilisateur - Simulation
  // On imagine une fonction getUserKYCLevel(UserID) qui retourne le niveau.
  const userKYCLevel = 'Tier2_ID_Proof'; // Valeur simulée
  if (userKYCLevel !== 'Tier2_ID_Proof') {
    return res.status(403).json({ error: 'KYC check failed: Insufficient verification level.' });
  }

  // 3. **AML_CHECK**: Comparaison avec le seuil AML - Simulation
  const currentBTCRateUSD = 50000; // Taux de change simulé
  const transactionValueUSD = AmountBTC * currentBTCRateUSD;

  if (transactionValueUSD > config.aml_transaction_threshold_usd) {
    // 4. **ALERT**: Générer une alerte et mettre en attente
    console.log(`AML ALERT: Transaction for UserID ${UserID} of ${transactionValueUSD} USD exceeds threshold. Pending manual review.`);
    return res.status(202).json({
      status: 'Pending',
      message: 'Transaction exceeds AML threshold and is pending manual review.',
      transaction_id: `txn_${Date.now()}`,
    });
  }

  // 5. **EXECUTION**: Simulation de l'exécution réussie
  console.log(`Executing conversion for UserID ${UserID}: ${AmountBTC} BTC to ${TargetCurrency}.`);
  res.status(200).json({
    status: 'Completed',
    message: 'Conversion executed successfully.',
    transaction_id: `txn_${Date.now()}`,
    details: {
      amount_btc: AmountBTC,
      target_currency: TargetCurrency,
      destination: DestinationAccount,
    },
  });
};

module.exports = {
  executeConversion,
};