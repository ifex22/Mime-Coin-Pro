import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ShieldAlert, Flame, Coins, UserCog, Ban, ShoppingCart } from "lucide-react";
import { ServicePaymentModal } from "./service-payment-modal";
import { APP_CONFIG } from "@/config";
import { toast } from "@/hooks/use-toast";
import { useState } from "react";

interface TokenServicesProps {
  treasuryWallet?: string;
}

export function TokenServices({ treasuryWallet }: TokenServicesProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const handleServiceSuccess = () => {
    toast({
        title: "Batch Action Scheduled",
        description: `${selectedIds.length} services initiated. Check your wallet for confirmation.`,
    });
    setSelectedIds([]);
  };

  const services = [
    {
      id: "revoke",
      name: "Revoke Authority",
      description: "Freeze minting and metadata updates permanently. Essential for trust.",
      price: APP_CONFIG.SERVICES_PRICING.REVOKE_AUTHORITY,
      icon: ShieldAlert,
      color: "text-red-400"
    },
    {
      id: "mint",
      name: "Mint Tokens",
      description: "Mint new supply to a specific wallet (if authority is active).",
      price: APP_CONFIG.SERVICES_PRICING.MINT_TOKENS,
      icon: Coins,
      color: "text-green-400"
    },
    {
      id: "burn",
      name: "Burn Tokens",
      description: "Permanently remove tokens from circulation to reduce supply.",
      price: APP_CONFIG.SERVICES_PRICING.BURN_TOKENS,
      icon: Flame,
      color: "text-orange-400"
    },
    {
      id: "ownership",
      name: "Transfer Ownership",
      description: "Transfer contract ownership to another wallet address.",
      price: APP_CONFIG.SERVICES_PRICING.OWNERSHIP_TRANSFER,
      icon: UserCog,
      color: "text-blue-400"
    },
    {
      id: "renounce",
      name: "Renounce Ownership",
      description: "Permanently give up ownership. Makes the contract immutable.",
      price: APP_CONFIG.SERVICES_PRICING.RENOUNCE_OWNERSHIP,
      icon: Ban,
      color: "text-purple-400"
    }
  ];

  const toggleService = (id: string) => {
    setSelectedIds(prev => 
        prev.includes(id) 
            ? prev.filter(item => item !== id) 
            : [...prev, id]
    );
  };

  const selectedServices = services.filter(s => selectedIds.includes(s.id));
  const totalCost = Number(selectedServices.reduce((sum, s) => sum + s.price, 0).toFixed(2));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between sticky top-16 z-40 bg-background/80 backdrop-blur-md p-4 rounded-xl border border-border mb-4 shadow-lg">
        <div>
            <h2 className="text-xl font-display font-bold">Token Manager</h2>
            <div className="text-xs text-muted-foreground">Professional Post-Launch Tools</div>
        </div>
        
        <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
                <div className="text-xs font-bold text-muted-foreground">Selected: {selectedServices.length}</div>
                <div className="text-lg font-mono font-bold text-primary">{totalCost} SOL</div>
            </div>

            <ServicePaymentModal
                services={selectedServices.map(s => ({ name: s.name, price: s.price }))}
                treasuryWallet={treasuryWallet}
                onSuccess={handleServiceSuccess}
                trigger={
                    <Button disabled={selectedServices.length === 0} className="font-bold bg-primary hover:bg-primary/90 text-white">
                        <ShoppingCart className="w-4 h-4 mr-2" /> 
                        Pay {totalCost > 0 ? `${totalCost} SOL` : "Total"}
                    </Button>
                }
            />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {services.map((service) => {
          const isSelected = selectedIds.includes(service.id);
          return (
            <Card 
                key={service.id} 
                className={`p-5 border-border transition-all cursor-pointer hover:border-primary/50 relative group ${isSelected ? 'bg-primary/5 border-primary ring-1 ring-primary' : 'bg-card/30'}`}
                onClick={() => toggleService(service.id)}
            >
                <div className="absolute top-4 right-4">
                    <Checkbox 
                        checked={isSelected}
                        className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                    />
                </div>

                <div className={`mb-3 p-2 w-fit rounded-lg bg-background border border-border ${service.color}`}>
                    <service.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-base mb-1">{service.name}</h3>
                <p className="text-xs text-muted-foreground mb-4 h-10 overflow-hidden">{service.description}</p>
                
                <div className="mt-auto pt-2 border-t border-border/50 flex justify-between items-center text-sm font-mono">
                    <span className="text-muted-foreground">Fee</span>
                    <span className="font-bold">{service.price} SOL</span>
                </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
