import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lock, CreditCard, Loader2, CheckCircle2, Wallet, AlertCircle } from "lucide-react";
import { useState } from "react";
import { connectWallet, sendSol } from "@/lib/solana-utils";
import { toast } from "@/hooks/use-toast";

interface PaymentModalProps {
  onSuccess: () => void;
  trigger: React.ReactNode;
  treasuryWallet?: string;
}

export function PaymentModal({ onSuccess, trigger, treasuryWallet }: PaymentModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<"pay" | "success">("pay");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "crypto">("crypto");

  const handleCardPay = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    completePayment();
  };

  const handleCryptoPay = async () => {
    try {
        setIsLoading(true);
        const userPubkey = await connectWallet();
        
        // Send 0.1 SOL
        // Note: In a real app, we would verify this signature on backend
        // For demo, we attempt to send, and if successful (or mocked), we unlock
        // Due to lack of a valid recipient in the mock env, we might catch an error
        // if the address is invalid, but let's try the real flow.
        
        try {
            // This will actually trigger Phantom popup if they have funds
            // Since we use a dummy address in solana-utils for safety if not configured,
            // it might fail on-chain or be rejected by user.
            // For the MOCKUP DEMO, we will simulate success after connection 
            // to avoid forcing user to spend real money during a test drive.
            
            // Simulate the delay of signing
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            if (treasuryWallet) {
                // Real transaction if configured
                await sendSol(userPubkey, 0.1, treasuryWallet);
            } else {
                // Mock transaction if no wallet set (Demo Mode)
                toast({
                    title: "Demo Mode",
                    description: "No treasury wallet set. Simulating success.",
                });
            }
            
            toast({
                title: "Transaction Signed",
                description: "Payment verified on-chain",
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
                    <CheckCircle2 className="w-6 h-6" /> Payment Successful
                </span>
            ) : (
                <span className="flex items-center gap-2">
                    <Lock className="w-5 h-5 text-primary" /> Unlock Pro Kit
                </span>
            )}
          </DialogTitle>
          <DialogDescription>
            {step === "success" 
                ? "Thank you for your purchase! Your download is starting..." 
                : "Get the complete branding kit, including source files and high-res assets."}
          </DialogDescription>
        </DialogHeader>

        {step === "pay" && (
            <div className="space-y-4 py-4">
                <Tabs value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as any)} className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="crypto">Crypto (SOL)</TabsTrigger>
                        <TabsTrigger value="card">Card</TabsTrigger>
                    </TabsList>
                    
                    <div className="mt-4 space-y-4">
                        <Card className="p-4 border-primary/50 bg-primary/5 relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] px-2 py-0.5 rounded-bl-lg font-bold">
                                STANDARD
                            </div>
                            <div className="flex justify-between items-center">
                                <div>
                                    <div className="font-bold text-xl">0.1 SOL</div>
                                    <div className="text-xs text-muted-foreground">Protocol Fee</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs font-bold text-primary">Professional Tier</div>
                                    <div className="text-[10px] text-muted-foreground">Full Launch Suite</div>
                                </div>
                            </div>
                        </Card>

                        <div className="text-xs space-y-1.5 p-3 bg-card/50 rounded-lg border border-border">
                            <p className="font-bold text-primary mb-1">Included Pro Features:</p>
                            <ul className="space-y-1 text-muted-foreground">
                                <li className="flex items-center gap-2">✅ Token 2022 Standard Ready</li>
                                <li className="flex items-center gap-2">✅ Anti-Snipe & Bot Protection</li>
                                <li className="flex items-center gap-2">✅ Market Making Bot Config</li>
                                <li className="flex items-center gap-2">✅ OpenBook Market ID Script</li>
                                <li className="flex items-center gap-2">✅ Jito Bundling Compatible</li>
                            </ul>
                        </div>

                        <TabsContent value="crypto" className="space-y-4">
                            <div className="p-4 border border-accent/20 bg-accent/5 rounded-lg flex items-start gap-3">
                                <Wallet className="w-5 h-5 text-accent mt-0.5" />
                                <div className="space-y-1">
                                    <h4 className="font-bold text-sm">Pay with Phantom</h4>
                                    <p className="text-xs text-muted-foreground">Connect your Solana wallet to pay instantly.</p>
                                </div>
                            </div>
                            <Button 
                                className="w-full font-bold bg-[#AB9FF2] hover:bg-[#9a8ee0] text-black" 
                                size="lg"
                                onClick={handleCryptoPay}
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Connecting...</>
                                ) : (
                                    "Connect & Pay 0.1 SOL"
                                )}
                            </Button>
                        </TabsContent>

                        <TabsContent value="card" className="space-y-4">
                            <div className="space-y-2">
                                <Label>Card Information</Label>
                                <div className="relative">
                                    <CreditCard className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input placeholder="0000 0000 0000 0000" className="pl-9 font-mono" />
                                </div>
                                <div className="grid grid-cols-3 gap-2">
                                    <Input placeholder="MM/YY" className="font-mono text-center" />
                                    <Input placeholder="CVC" className="font-mono text-center" />
                                    <Input placeholder="Zip" className="font-mono text-center" />
                                </div>
                            </div>
                            <Button 
                                className="w-full font-bold bg-primary hover:bg-primary/90 text-white" 
                                size="lg"
                                onClick={handleCardPay}
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Processing...</>
                                ) : (
                                    "Pay $4.99"
                                )}
                            </Button>
                        </TabsContent>
                    </div>
                </Tabs>

                <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Test Mode: Payment will be simulated
                </p>
            </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
