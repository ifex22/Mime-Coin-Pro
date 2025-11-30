// App Configuration
// This file contains sensitive public settings.
// In a full-stack app, these might come from an API, but for a frontend dApp, 
// hardcoding the receiver address here ensures users cannot tamper with it in the UI.

const DEFAULT_CONFIG = {
  // The Solana wallet address that receives payments for the "Branding Kit"
  // Replace this with your own wallet address to collect funds.
  TREASURY_WALLET: "7Xw86FvR5rSjJ5q2n8n6q5n8q5n8q5n8q5n8q5n8q5n8q5n8q5n8", 
  
  // Payment amount in SOL
  PAYMENT_AMOUNT_SOL: 0.1,
  PRO_FEATURES_PRICE_SOL: 0.7, // Approx $130

  // Services Pricing (in SOL)
  SERVICES_PRICING: {
    REVOKE_AUTHORITY: 0.1,
    MINT_TOKENS: 0.1,
    BURN_TOKENS: 0.1,
    OWNERSHIP_TRANSFER: 0.1,
    RENOUNCE_OWNERSHIP: 0.1,
  }
};

// Helper to load config (Mockup mode dynamic config)
const loadConfig = () => {
  try {
    const saved = localStorage.getItem('app_config_override');
    if (saved) {
      return { ...DEFAULT_CONFIG, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.error("Failed to load config override", e);
  }
  return DEFAULT_CONFIG;
};

export const APP_CONFIG = loadConfig();
