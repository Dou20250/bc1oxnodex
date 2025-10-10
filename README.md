# bc1oxNodex

Plateforme sécurisée de conversion d'actifs numériques (Bitcoin) avec conformité LCB-FT/RGPD et fonction d'importation par clé privée (sweeping).

Ce projet est une implémentation de base en Node.js et Express des services décrits dans les schémas JSON fournis.

## Prérequis

- Node.js (v14 ou supérieure)
- npm

## Installation

1. Clonez le dépôt :
   ```bash
   git clone https://github.com/Dou20250/bc1oxnodex.git
   cd bc1oxnodex
   ```

2. Installez les dépendances :
   ```bash
   npm install
   ```

## Lancement de l'application

Pour démarrer le serveur, exécutez la commande suivante :

```bash
npm start
```

Le serveur sera lancé sur `http://localhost:3000`.

## Endpoints de l'API

### Conversion

- **POST /trade/execute**
  - Permet de simuler une conversion de BTC vers une monnaie fiduciaire.
  - **Corps de la requête :**
    ```json
    {
      "UserID": "user-123",
      "SourceWalletID": "wallet-abc",
      "AmountBTC": 0.1,
      "TargetCurrency": "EUR",
      "DestinationAccount": "FR7630006000011234567890189",
      "SecurityToken": "valid_mfa_token"
    }
    ```

### Sweeping de Clé Privée

- **POST /wallet/sweep_broadcast**
  - Permet de simuler la diffusion d'une transaction de "sweeping".
  - **Corps de la requête :**
    ```json
    {
      "UserID": "user-789-tier3",
      "SourceAddress": "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
      "FeeRateSatsPerByte": 50,
      "SignedTransactionHex": "0100000001..."
    }
    ```