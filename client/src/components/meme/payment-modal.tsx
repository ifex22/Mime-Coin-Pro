import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Lock, CreditCard, Loader2, CheckCircle2 } from "lucide-react";
import { useState } from "react";

interface PaymentModalProps {
  onSuccess: () => void;
  trigger: React.ReactNode;
}

export function PaymentModal({ onSuccess, trigger }: PaymentModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<"pay" | "success">("pay");

  const handlePay = async () => {
    setIsLoading(true);
    // Simulate network request
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    setStep("success");
    // Wait a bit then close and callback
    setTimeout(() => {
        setIsOpen(false);
        onSuccess();
        setStep("pay"); // Reset for next time if needed, though usually we'd keep it unlocked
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
            <div className="space-y-6 py-4">
            <div className="grid grid-cols-2 gap-4">
                <Card className="p-4 border-primary/50 bg-primary/5 cursor-pointer hover:bg-primary/10 transition-colors relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] px-2 py-0.5 rounded-bl-lg font-bold">
                        BEST VALUE
                    </div>
                    <div className="font-bold text-lg">$4.99</div>
                    <div className="text-xs text-muted-foreground">Full Kit</div>
                </Card>
                <Card className="p-4 border-border cursor-pointer hover:bg-accent/5 transition-colors opacity-50">
                    <div className="font-bold text-lg">$0.99</div>
                    <div className="text-xs text-muted-foreground">Logo Only</div>
                </Card>
            </div>

            <div className="space-y-4">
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
            </div>

            <Button 
                className="w-full font-bold bg-primary hover:bg-primary/90 text-white" 
                size="lg"
                onClick={handlePay}
                disabled={isLoading}
            >
                {isLoading ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Processing...</>
                ) : (
                    "Pay $4.99"
                )}
            </Button>
            
            <p className="text-xs text-center text-muted-foreground">
                Secured by Stripe (Mock)
            </p>
            </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
