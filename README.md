# Secure Bitcoin/Lightning Wallet - Project Documentation

## 1. System Architecture

The architecture of this non-custodial wallet is designed to be fundamentally decentralized. The guiding principle is that **the user's private keys must never leave the client device**. The "backend" is not a central server managing accounts, but rather a set of services that the client queries to get the state of the blockchain network.

The architecture is divided into three main layers:

### A. Client Application (Mobile)
This is the core of the system. This application is responsible for:
1.  **Wallet Management**: Creation (BIP39), import, key derivation (BIP32/84).
2.  **Secure Storage**: Encrypting and storing private keys using the device's hardware security mechanisms.
3.  **Transaction Building**: Selecting UTXOs, calculating fees, and creating raw (unsigned) Bitcoin transactions.
4.  **Transaction Signing**: Using the stored private keys to sign transactions, after explicit user authorization (PIN, biometrics).
5.  **User Interface (UI/UX)**: Displaying balances, history, generating/scanning QR codes, and managing Lightning channels.
6.  **Service Interaction**: Communicating with Bitcoin nodes and Lightning services to sync state and broadcast transactions.

### B. Blockchain Interaction Layer (Data Services)
The client needs to access blockchain data. To maintain the non-custodial nature, the client should be able to connect to different sources, ideally its own.
1.  **Bitcoin Full/Light Node**: The wallet connects to a Bitcoin node to:
    *   Retrieve information about UTXOs (Unspent Transaction Outputs) associated with its addresses.
    *   Broadcast signed transactions to the network.
    *   Get block headers for validation.
    *   *Recommended option*: Use the Electrum protocol. The client can connect to a public Electrum server or, for maximum privacy, to its own server (ElectrumX, electrs).
2.  **Ancillary Services API (Optional and trustless)**: A small, stateless backend service can be used for non-critical functions:
    *   **Fee Estimation**: Aggregating data from multiple sources (e.g., mempool.space API) to recommend optimal transaction fees.
    *   **Market Data**: Retrieving BTC/fiat exchange rates.
    *   *Critical*: This service never has access to keys, addresses, or user history.

### C. Lightning Network Interaction Layer
Managing a Lightning node is complex (liquidity management, connectivity). The architecture must provide a mobile-first solution.
1.  **Embedded LN Node (via LDK)**: The best approach for a non-custodial mobile wallet is to integrate a lightweight Lightning node directly into the application via the **Lightning Development Kit (LDK)**.
    *   The user controls their channel funds.
    *   The LDK node handles channel opening/closing and payment routing.
    *   It uses the blockchain interaction layer (point B) to monitor relevant on-chain transactions.
2.  **Lightning Service Provider (LSP)**: To simplify the user experience, the wallet can integrate with an LSP.
    *   The LSP can assist with automatic inbound channel opening, thus providing initial liquidity.
    *   This interaction remains non-custodial: the LSP never holds the keys to the user's funds.

---

## 2. Recommended Technology Stack

This stack is chosen to maximize security, performance, and development efficiency for a cross-platform mobile application.

*   **Mobile Framework**: **React Native**
    *   **Language**: TypeScript for code robustness and maintainability.
    *   **Justification**: Allows sharing a large codebase between iOS and Android. The JavaScript/TypeScript ecosystem has excellent libraries for UI and state management, while critical Bitcoin/LN logic will be delegated to more performant and secure libraries written in Rust.

*   **Bitcoin & Lightning Logic (Wallet Core)**: **Rust**
    *   **On-Chain Library**: **Bitcoin Development Kit (BDK)**
        *   **Justification**: BDK is a modern, descriptor-based library that abstracts the complexity of UTXO management, synchronization, and transaction building. It is built on `rust-bitcoin`, the most audited and respected library in the ecosystem.
    *   **Lightning Library**: **Lightning Development Kit (LDK)**
        *   **Justification**: LDK is designed to integrate native, non-custodial Lightning support into any application. Its modular nature allows for building a lightweight LN node, perfect for a mobile environment.
    *   **Integration**: The Rust code (BDK/LDK) will be compiled into native libraries for iOS and Android and integrated into the React Native application via a Foreign Function Interface (FFI).

*   **Key Libraries and Tools**
    *   **State Management**: Zustand or Redux Toolkit for predictable application state management.
    *   **Navigation**: React Navigation.
    *   **Native Secure Storage**: A custom native module to interact directly with:
        *   **iOS**: Keychain Services (for encrypted data).
        *   **Android**: Android Keystore System.

---

## 3. Security and Standards Compliance Plan

Security is the cornerstone of this project and must be integrated at every stage of development.

### A. Key Storage Security (At Rest)
1.  **Mnemonic Generation**: The mnemonic phrase (BIP39) is generated on the device and presented to the user. It must never be stored in plaintext.
2.  **Encryption**: The mnemonic phrase and derived private keys are encrypted with the **AES-256-GCM** algorithm.
3.  **Encryption Key**: This encryption key is itself protected by the device's secure hardware. It is unlocked only via user authentication (PIN, biometrics).
    *   **iOS**: The encryption key is stored and managed by the **Secure Enclave**.
    *   **Android**: Use of the **Android Keystore System**, ideally with **StrongBox** hardware support.
4.  **PIN Key Derivation**: The user's PIN must be transformed into an encryption key via a robust key derivation algorithm like **scrypt** or **Argon2** to prevent brute-force attacks.

### B. Transaction Signing Security (In Use)
1.  **Client-Side Signing**: 100% of signatures occur on the user's device. No information that could reconstruct a private key ever leaves the device.
2.  **Explicit Authorization**: Every transaction (on-chain and LN) must be explicitly authorized by the user via their PIN or biometrics. A clear summary of the transaction (amount, destination, fees) must be displayed before confirmation.
3.  **Partially Signed Bitcoin Transactions (PSBT) Support**: The BDK-based architecture will natively support the PSBT format. This paves the way for advanced scenarios, such as using an air-gapped hardware wallet as a co-signer (multisig) or primary signer.

### C. Standards Compliance (BIPs and BOLTs)
Adherence to standards is essential for interoperability and security. The wallet will implement:
*   **BIP39**: Mnemonic code for generating deterministic keys.
*   **BIP32**: Hierarchical Deterministic Wallets.
*   **BIP84**: Derivation for P2WPKH (Native SegWit) addresses. This is the default standard for fee efficiency.
*   **BIP21**: Bitcoin URI Scheme for formatting payment requests via QR code.
*   **BIP47**: Reusable Payment Codes for enhanced transaction privacy.
*   **BIP340/341/342 (Taproot)**: Integration to be planned to benefit from future improvements in fees, scalability, and privacy.
*   **BOLT 11 & 12**: Standards for Lightning invoices, allowing payment and generation of invoices compatible with the entire ecosystem.
