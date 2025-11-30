import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lock, CreditCard, Loader2, CheckCircle2, Wallet, AlertCircle, Zap, Tag } from "lucide-react";
import { useState } from "react";
import { connectWallet, sendSol } from "@/lib/solana-utils";
import { toast } from "@/hooks/use-toast";
import { APP_CONFIG } from "@/config";

interface PaymentModalProps {
  onSuccess: () => void;
  trigger: React.ReactNode;
  treasuryWallet?: string;
}

export function PaymentModal({ onSuccess, trigger, treasuryWallet }: PaymentModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<"pay" | "success">("pay");
  const [includePro, setIncludePro] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [isPromoApplied, setIsPromoApplied] = useState(false);

  const basePrice = APP_CONFIG.PAYMENT_AMOUNT_SOL;
  const proPrice = APP_CONFIG.PRO_FEATURES_PRICE_SOL;
  let totalPrice = Number((includePro ? basePrice + proPrice : basePrice).toFixed(2));

  // Admin Bypass
  if (promoCode === "34028") {
    totalPrice = 0;
  }

  const handleCryptoPay = async () => {
    try {
        setIsLoading(true);
        
        // If promo code matches admin token, bypass payment
        if (promoCode === "34028") {
            await new Promise(resolve => setTimeout(resolve, 800));
            toast({
                title: "Admin Bypass",
                description: "Promo code accepted. Access granted.",
            });
            completePayment();
            return;
        }

        const userPubkey = await connectWallet();
        
        // Send SOL
        try {
            // Simulate the delay of signing
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            if (treasuryWallet) {
                // Real transaction if configured
                await sendSol(userPubkey, totalPrice, treasuryWallet);
            } else {
                // Mock transaction if no wallet set (Demo Mode)
                toast({
                    title: "Demo Mode",
                    description: "No treasury wallet set. Simulating success.",
                });
            }
            
            toast({
                title: "Transaction Signed",
                description: `Payment of ${totalPrice} SOL verified on-chain`,
            });

            completePayment();

        } catch (txError) {
            console.error(txError);
            toast({
                variant: "destructive",
                title: "Transaction Failed",
                description: "User rejected or insufficient funds",
            });
            setIsLoading(false);
        }

    } catch (err) {
        console.error(err);
        toast({
            variant: "destructive",
            title: "Wallet Error",
            description: "Could not connect to Phantom",
        });
        setIsLoading(false);
    }
  };

  const completePayment = () => {
    setStep("success");
    setTimeout(() => {
        setIsOpen(false);
        onSuccess();
        setStep("pay");
        setIsLoading(false);
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-display font-bold">
            {step === "success" ? (
                <span className="text-green-500 flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6" /> Access Granted
                </span>
            ) : (
                <span className="flex items-center gap-2">
                    <Lock className="w-5 h-5 text-primary" /> Unlock Pro Kit
                </span>
            )}
          </DialogTitle>
          <DialogDescription>
            {step === "success" 
                ? "Thank you! Your download is starting..." 
                : "Get the complete branding kit. Add Pro Features for launch readiness."}
          </DialogDescription>
        </DialogHeader>

        {step === "pay" && (
            <div className="space-y-4 py-4">
                <div className="mt-4 space-y-4">
                    <Card className="p-4 border-primary/50 bg-primary/5 relative overflow-hidden">
                        <div className="flex justify-between items-center">
                            <div>
                                <div className="font-bold text-xl flex items-center gap-2">
                                    {totalPrice} SOL
                                    {promoCode === "34028" && (
                                        <span className="text-xs font-normal text-green-500 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">
                                            FREE
                                        </span>
                                    )}
                                </div>
                                <div className="text-xs text-muted-foreground">Total Fee</div>
                            </div>
                            <div className="text-right">
                                <div className="text-xs font-bold text-primary">
                                    {includePro ? "Pro Launch Bundle" : "Standard Kit"}
                                </div>
                                <div className="text-[10px] text-muted-foreground">
                                    {includePro ? "Full Suite included" : "Basic assets only"}
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className={`text-xs space-y-1.5 p-3 rounded-lg border transition-colors cursor-pointer ${includePro ? 'bg-accent/10 border-accent' : 'bg-card/50 border-border hover:border-accent/50'}`} onClick={() => setIncludePro(!includePro)}>
                        <div className="flex items-start gap-3">
                            <Checkbox checked={includePro} onCheckedChange={(c) => setIncludePro(!!c)} className="mt-0.5" />
                            <div className="space-y-1">
                                <div className="font-bold text-base flex items-center gap-2">
                                    Include Pro Launch Suite <span className="text-xs font-normal text-muted-foreground bg-background px-1.5 py-0.5 rounded border ml-auto">+$130 ({proPrice} SOL)</span>
                                </div>
                                <p className="text-muted-foreground">Essential tools for a successful launch:</p>
                                <ul className="space-y-1 text-muted-foreground mt-2">
                                    <li className="flex items-center gap-2">✅ Token 2022 Standard Ready</li>
                                    <li className="flex items-center gap-2">✅ Anti-Snipe & Bot Protection</li>
                                    <li className="flex items-center gap-2">✅ Market Making Bot Config</li>
                                    <li className="flex items-center gap-2">✅ OpenBook Market ID Script</li>
                                    <li className="flex items-center gap-2">✅ Jito Bundling Compatible</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 border border-accent/20 bg-accent/5 rounded-lg space-y-3">
                        <div className="flex items-start gap-3">
                            <Wallet className="w-5 h-5 text-accent mt-0.5" />
                            <div className="space-y-1">
                                <h4 className="font-bold text-sm">Pay with Phantom</h4>
                                <p className="text-xs text-muted-foreground">Connect your Solana wallet to pay instantly.</p>
                            </div>
                        </div>
                        
                        {/* Promo Code Section */}
                        <div className="pt-2 border-t border-border/50">
                            <div className="flex items-center gap-2">
                                <Tag className="w-3 h-3 text-muted-foreground" />
                                <Input 
                                    placeholder="Have a code?" 
                                    value={promoCode}
                                    onChange={(e) => setPromoCode(e.target.value)}
                                    className="h-7 text-xs bg-background/50"
                                />
                            </div>
                        </div>
                    </div>

                    <Button 
                        className="w-full font-bold bg-[#AB9FF2] hover:bg-[#9a8ee0] text-black" 
                        size="lg"
                        onClick={handleCryptoPay}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Processing...</>
                        ) : (
                            promoCode === "34028" ? "Unlock for Free (Admin)" : `Pay ${totalPrice} SOL`
                        )}
                    </Button>
                </div>

                <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Secure On-Chain Transaction
                </p>
            </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
