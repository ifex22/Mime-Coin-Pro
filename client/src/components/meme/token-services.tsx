import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldAlert, Flame, Coins, UserCog, ArrowRight, Ban } from "lucide-react";
import { ServicePaymentModal } from "./service-payment-modal";
import { APP_CONFIG } from "@/config";
import { toast } from "@/hooks/use-toast";

interface TokenServicesProps {
  treasuryWallet?: string;
}

export function TokenServices({ treasuryWallet }: TokenServicesProps) {
  const handleServiceSuccess = (service: string) => {
    toast({
        title: "Action Scheduled",
        description: `${service} initiated. Check your wallet for confirmation.`,
    });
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <h2 className="text-2xl font-display font-bold">Token Manager</h2>
            <div className="text-sm text-muted-foreground">Professional Post-Launch Tools</div>
        </div>
        <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold border border-primary/20">
            🛡️ Standard Protocol Fee: 0.1 SOL
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {services.map((service) => (
          <Card key={service.id} className="p-5 border-border bg-card/30 hover:bg-card/50 transition-colors flex flex-col justify-between group">
            <div>
                <div className={`mb-3 p-2 w-fit rounded-lg bg-background border border-border ${service.color}`}>
                    <service.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-1">{service.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
            </div>
            
            <ServicePaymentModal
                serviceName={service.name}
                description={service.description}
                priceSol={service.price}
                icon={service.icon}
                treasuryWallet={treasuryWallet}
                onSuccess={() => handleServiceSuccess(service.name)}
                trigger={
                    <Button variant="outline" className="w-full group-hover:border-primary/50 group-hover:bg-primary/5 transition-all">
                        Select <span className="ml-auto font-mono text-xs opacity-70">{service.price} SOL</span>
                    </Button>
                }
            />
          </Card>
        ))}
      </div>
    </div>
  );
}
