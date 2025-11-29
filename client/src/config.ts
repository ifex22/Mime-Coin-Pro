// App Configuration
// This file contains sensitive public settings.
// In a full-stack app, these might come from an API, but for a frontend dApp, 
// hardcoding the receiver address here ensures users cannot tamper with it in the UI.

export const APP_CONFIG = {
  // The Solana wallet address that receives payments for the "Branding Kit"
  // Replace this with your own wallet address to collect funds.
  TREASURY_WALLET: "7Xw86FvR5rSjJ5q2n8n6q5n8q5n8q5n8q5n8q5n8q5n8q5n8q5n8", 
  
  // Payment amount in SOL
  PAYMENT_AMOUNT_SOL: 0.1,

  // Services Pricing (in SOL)
  SERVICES_PRICING: {
    REVOKE_AUTHORITY: 0.03,
    MINT_TOKENS: 0.03,
    BURN_TOKENS: 0.03,
    OWNERSHIP_TRANSFER: 0.03,
    RENOUNCE_OWNERSHIP: 0.03,
  }
};
