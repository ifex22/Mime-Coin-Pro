import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Rocket, Globe, Copy, Check, Lock, Droplets, ArrowRight } from "lucide-react";
import { PaymentModal } from "./payment-modal";
import { toast } from "@/hooks/use-toast";

interface LaunchpadProps {
  treasuryWallet?: string;
  isPaid: boolean;
  setIsPaid: (paid: boolean) => void;
}

export function Launchpad({ treasuryWallet, isPaid, setIsPaid }: LaunchpadProps) {
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployedAddress, setDeployedAddress] = useState<string | null>(null);
  const [isCreatingPool, setIsCreatingPool] = useState(false);
  const [poolCreated, setPoolCreated] = useState(false);

  const handleDeploy = () => {
    setIsDeploying(true);
    toast({
        title: "Initiating Deployment",
        description: "Compiling contract and preparing transaction...",
    });

    // Simulate deployment steps
    setTimeout(() => {
        toast({
            title: "Deploying to Solana",
            description: "Sending transaction to Mainnet Beta...",
        });
    }, 1500);

    setTimeout(() => {
        const mockAddress = "So1111" + Math.random().toString(36).substring(2, 15) + "111111";
        setDeployedAddress(mockAddress);
        setIsDeploying(false);
        toast({
            title: "Deployment Successful!",
            description: `Token Created: ${mockAddress.substring(0, 8)}...`,
            className: "bg-green-500 text-white border-none"
        });
    }, 3500);
  };

  const handleCreatePool = () => {
    setIsCreatingPool(true);
    toast({
        title: "Initializing Raydium Pool",
        description: "Setting up AMM ID and OpenBook Market...",
    });

    setTimeout(() => {
        setIsCreatingPool(false);
        setPoolCreated(true);
        toast({
            title: "Liquidity Pool Created!",
            description: "Trading is now live on Raydium.",
            className: "bg-green-500 text-white border-none"
        });
    }, 3000);
  };

  const copyAddress = () => {
    if (deployedAddress) {
        navigator.clipboard.writeText(deployedAddress);
        toast({ title: "Copied to clipboard" });
    }
  };

  return (
    <Card className="p-5 bg-gradient-to-br from-primary/20 to-purple-900/20 border-primary/50 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-3 opacity-10">
            <Rocket className="w-24 h-24" />
        </div>
        
        <h2 className="font-display font-bold mb-2 text-xl flex items-center gap-2">
            <Rocket className="w-5 h-5 text-primary" /> Launchpad
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
            Ready to launch? Deploy your token to Solana instantly.
        </p>

        {!deployedAddress ? (
            <div className="space-y-3">
                {/* Step 1: Unlock */}
                {!isPaid ? (
                    <div className="space-y-3">
                        <div className="bg-background/40 p-3 rounded border border-primary/20 flex items-center gap-3">
                            <div className="bg-primary/20 p-2 rounded-full">
                                <Lock className="w-4 h-4 text-primary" />
                            </div>
                            <div className="text-xs text-muted-foreground">
                                1. Unlock Deployment & Downloads
                            </div>
                        </div>
                        <PaymentModal 
                            treasuryWallet={treasuryWallet}
                            onSuccess={() => {
                                setIsPaid(true);
                                toast({ 
                                    title: "Pro Features Unlocked", 
                                    description: "Launchpad and Downloads are now ready." 
                                });
                            }}
                            trigger={
                                <Button className="w-full font-bold bg-[#AB9FF2] hover:bg-[#9a8ee0] text-black shadow-[0_0_20px_rgba(171,159,242,0.3)]">
                                    <Rocket className="w-4 h-4 mr-2" /> Unlock Launchpad
                                </Button>
                            }
                        />
                    </div>
                ) : (
                    <div className="space-y-3">
                        <div className="bg-background/40 p-3 rounded border border-green-500/20 flex items-center gap-3">
                            <div className="bg-green-500/20 p-2 rounded-full">
                                <Check className="w-4 h-4 text-green-500" />
                            </div>
                            <div className="text-xs text-muted-foreground">
                                1. Launchpad Unlocked
                            </div>
                        </div>
                        
                        {/* Step 2: Deploy */}
                        <div className="space-y-2">
                            <div className="flex gap-2">
                                <Button 
                                    onClick={handleDeploy} 
                                    disabled={isDeploying}
                                    className="w-full font-bold bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
                                >
                                    {isDeploying ? (
                                        <>Running Deployment Script...</>
                                    ) : (
                                        <>2. Deploy to Mainnet <Globe className="w-4 h-4 ml-2" /></>
                                    )}
                                </Button>
                                <Button variant="outline" onClick={handleDeploy} disabled={isDeploying}>
                                    Devnet
                                </Button>
                            </div>
                            <p className="text-[10px] text-center text-muted-foreground">
                                Estimated Cost: ~0.02 SOL (Network Fees)
                            </p>
                        </div>
                    </div>
                )}

                {/* Step 3: Liquidity Preview (Disabled) */}
                <div className="pt-2 border-t border-border/50 opacity-50">
                    <h3 className="text-sm font-bold mb-2 flex items-center gap-2 text-muted-foreground">
                        <Droplets className="w-4 h-4" /> 3. Liquidity (Locked)
                    </h3>
                    <div className="bg-background/30 p-3 rounded-lg border border-border space-y-3">
                        <div className="text-xs text-muted-foreground">
                            Deploy token first to enable Raydium pool creation.
                        </div>
                        <Button disabled className="w-full bg-muted text-muted-foreground border border-border">
                            Create Raydium Pool
                        </Button>
                    </div>
                </div>
            </div>
        ) : (
            <div className="space-y-4 animate-in fade-in zoom-in duration-300">
                <div className="bg-background/50 p-3 rounded-lg border border-green-500/30">
                    <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                        <Check className="w-3 h-3 text-green-500" /> Token Address
                    </div>
                    <div className="flex items-center justify-between gap-2">
                        <code className="text-xs font-mono font-bold text-green-400 break-all">
                            {deployedAddress}
                        </code>
                        <Button size="icon" variant="ghost" className="h-6 w-6 shrink-0" onClick={copyAddress}>
                            <Copy className="w-3 h-3" />
                        </Button>
                    </div>
                </div>

                <div className="pt-2 border-t border-border/50">
                    <h3 className="text-sm font-bold mb-2 flex items-center gap-2">
                        <Droplets className="w-4 h-4 text-blue-400" /> Liquidity
                    </h3>
                    
                    {!poolCreated ? (
                        <div className="bg-background/30 p-3 rounded-lg border border-blue-500/20 space-y-3">
                            <div className="text-xs text-muted-foreground">
                                Token is live! Now create a liquidity pool on Raydium to enable trading.
                            </div>
                            <Button 
                                onClick={handleCreatePool} 
                                disabled={isCreatingPool}
                                className="w-full bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/50"
                            >
                                {isCreatingPool ? "Initializing AMM..." : "Create Raydium Pool"}
                            </Button>
                            <p className="text-[10px] text-center text-muted-foreground">
                                Est. Cost: ~0.4 SOL (OpenBook Market ID + Fees)
                            </p>
                        </div>
                    ) : (
                        <div className="bg-blue-500/10 p-3 rounded-lg border border-blue-500/30 text-center space-y-2">
                            <div className="text-sm font-bold text-blue-300 flex items-center justify-center gap-2">
                                <Check className="w-4 h-4" /> Pool Created
                            </div>
                            <Button 
                                variant="secondary" 
                                size="sm" 
                                className="w-full"
                                onClick={() => window.open(`https://raydium.io/swap/?inputCurrency=sol&outputCurrency=${deployedAddress}`, '_blank')}
                            >
                                Trade on Raydium <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    )}
                </div>
                
                <Button className="w-full bg-secondary text-secondary-foreground" onClick={() => window.open(`https://solscan.io/token/${deployedAddress}`, '_blank')}>
                    View on Solscan
                </Button>
            </div>
        )}
    </Card>
  );
}
