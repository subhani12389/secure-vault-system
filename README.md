# Secure Vault System

## Overview
This system demonstrates a secure two-contract architecture where:
- The Vault holds funds
- The AuthorizationManager validates off-chain permissions

## Architecture
- SecureVault: Holds ETH and executes withdrawals
- AuthorizationManager: Verifies signatures and prevents replay

## Authorization Flow
1. Vault address, chainId, recipient, amount, nonce are hashed
2. Hash is signed off-chain by AuthorizationManager owner
3. Signature is submitted to Vault.withdraw()
4. Vault calls AuthorizationManager.verifyAuthorization()
5. Authorization is consumed exactly once
6. Funds are transferred

## Guarantees
- Authorization cannot be reused
- Vault never verifies signatures
- State updates happen before transfers
- Deterministic reverts on failure

## Running Locally
```bash
docker-compose up --build
