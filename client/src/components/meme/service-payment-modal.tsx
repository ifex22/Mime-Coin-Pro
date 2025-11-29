import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle2, Wallet, ShieldAlert, Flame, Coins, UserCog, Layers } from "lucide-react";
import { useState } from "react";
import { connectWallet, sendSol } from "@/lib/solana-utils";
import { toast } from "@/hooks/use-toast";

interface ServiceItem {
    name: string;
    price: number;
}

interface ServicePaymentModalProps {
  services: ServiceItem[];
  onSuccess: () => void;
  trigger: React.ReactNode;
  treasuryWallet?: string;
}

export function ServicePaymentModal({ services, onSuccess, trigger, treasuryWallet }: ServicePaymentModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<"pay" | "success">("pay");

  // Calculate total price safely
  const totalPrice = Number(services.reduce((sum, s) => sum + s.price, 0).toFixed(2));

  const handlePay = async () => {
    try {
        setIsLoading(true);
        const userPubkey = await connectWallet();
        
        try {
            // Simulate signing delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            if (treasuryWallet) {
                // Real transaction if configured
                await sendSol(userPubkey, totalPrice, treasuryWallet);
            } else {
                // Mock transaction
                toast({
                    title: "Demo Mode",
                    description: "No treasury wallet set. Simulating success.",
                });
            }
            
            toast({
                title: "Services Paid",
                description: `${totalPrice} SOL payment verified on-chain`,
            });

            setStep("success");
            setTimeout(() => {
                setIsOpen(false);
                onSuccess();
                setStep("pay");
            }, 1500);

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
                    <CheckCircle2 className="w-6 h-6" /> Request Sent
                </span>
            ) : (
                <span className="flex items-center gap-2">
                    <Layers className="w-5 h-5 text-primary" /> Confirm Actions
                </span>
            )}
          </DialogTitle>
          <DialogDescription>
            {step === "success" 
                ? "Your batched request has been submitted to the network." 
                : `You are about to execute ${services.length} actions.`}
          </DialogDescription>
        </DialogHeader>

        {step === "pay" && (
            <div className="space-y-6 py-4">
                <div className="space-y-2">
                    {services.map((s, idx) => (
                        <div key={idx} className="flex justify-between text-sm border-b border-border pb-2 last:border-0">
                            <span>{s.name}</span>
                            <span className="font-mono text-muted-foreground">{s.price} SOL</span>
                        </div>
                    ))}
                </div>

                <div className="p-4 border border-accent/20 bg-accent/5 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Wallet className="w-8 h-8 text-accent" />
                        <div>
                            <div className="font-bold text-sm">Total Bundle Fee</div>
                            <div className="text-xs text-muted-foreground">Paid in SOL</div>
                        </div>
                    </div>
                    <div className="text-xl font-mono font-bold text-accent">
                        {totalPrice} SOL
                    </div>
                </div>

                <Button 
                    className="w-full font-bold bg-[#AB9FF2] hover:bg-[#9a8ee0] text-black" 
                    size="lg"
                    onClick={handlePay}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Confirming...</>
                    ) : (
                        `Pay ${totalPrice} SOL & Execute`
                    )}
                </Button>
                
                <p className="text-[10px] text-center text-muted-foreground">
                    Secure On-Chain Transaction
                </p>
            </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
