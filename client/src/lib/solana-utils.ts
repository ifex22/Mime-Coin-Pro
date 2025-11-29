import { Connection, PublicKey, Transaction, SystemProgram, LAMPORTS_PER_SOL } from "@solana/web3.js";

// A hardcoded "treasury" wallet for the demo
// In a real app, this would be your business wallet
const TREASURY_WALLET = "7Xw86FvR5rSjJ5q2n8n6q5n8q5n8q5n8q5n8q5n8q5n8"; // Mock placeholder

// Phantom/Window interface
declare global {
  interface Window {
    solana?: {
      isPhantom?: boolean;
      connect: (opts?: { onlyIfTrusted?: boolean }) => Promise<{ publicKey: PublicKey }>;
      signTransaction: (transaction: Transaction) => Promise<Transaction>;
    };
  }
}

export async function connectWallet() {
  if (!window.solana) {
    window.open("https://phantom.app/", "_blank");
    throw new Error("Phantom wallet not found");
  }
  const resp = await window.solana.connect();
  return resp.publicKey;
}

export async function sendSol(fromPubkey: PublicKey, amount: number) {
    if (!window.solana) throw new Error("Wallet not found");

    // 1. Connect to cluster (using Mainnet Beta or Devnet)
    // Ideally use a custom RPC in prod, but for demo use public mainnet
    const connection = new Connection("https://api.mainnet-beta.solana.com", "confirmed");

    // 2. Create Transaction
    const transaction = new Transaction();
    
    // 3. Add instructions
    // Note: Replace with valid recipient in prod
    // We will mock the recipient for safety in this demo unless user provides one
    const recipient = new PublicKey(TREASURY_WALLET.length === 44 ? TREASURY_WALLET : "11111111111111111111111111111111"); 

    transaction.add(
        SystemProgram.transfer({
            fromPubkey,
            toPubkey: recipient,
            lamports: amount * LAMPORTS_PER_SOL,
        })
    );

    // 4. Get latest blockhash
    const { blockhash } = await connection.getLatestBlockhash();
    transaction.recentBlockhash = blockhash;
    transaction.feePayer = fromPubkey;

    // 5. Request signature from Phantom
    const signed = await window.solana.signTransaction(transaction);

    // 6. Send raw transaction
    const signature = await connection.sendRawTransaction(signed.serialize());
    
    return signature;
}
