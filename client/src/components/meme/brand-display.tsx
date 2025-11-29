import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Terminal } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface BrandDisplayProps {
  generated: {
    name: string;
    symbol: string;
    emoji: string;
    lore: string;
    tokenomics: string;
    twitter: string;
    telegram: string;
    headline: string;
    roadmap: string;
    contract: string;
  };
}

export function BrandDisplay({ generated }: BrandDisplayProps) {
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: `${label} copied to clipboard.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Hero Identity Section */}
      <Card className="p-6 border-primary/20 bg-gradient-to-br from-card to-primary/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10 text-9xl select-none pointer-events-none">
            {generated.emoji}
        </div>
        
        <div className="relative z-10">
            <h2 className="font-display font-bold text-lg mb-4 text-primary">Identity</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="group">
                    <label className="text-xs text-muted-foreground uppercase tracking-wider font-mono">Name</label>
                    <div className="text-2xl font-bold mt-1 flex items-center gap-2">
                        {generated.name}
                        <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => copyToClipboard(generated.name, "Name")}>
                            <Copy className="w-3 h-3" />
                        </Button>
                    </div>
                </div>
                <div className="group">
                    <label className="text-xs text-muted-foreground uppercase tracking-wider font-mono">Symbol</label>
                    <div className="text-2xl font-bold mt-1 font-mono text-accent flex items-center gap-2">
                        ${generated.symbol}
                        <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => copyToClipboard(generated.symbol, "Symbol")}>
                            <Copy className="w-3 h-3" />
                        </Button>
                    </div>
                </div>
                <div className="group">
                    <label className="text-xs text-muted-foreground uppercase tracking-wider font-mono">Emoji</label>
                    <div className="text-4xl mt-1 flex items-center gap-2">
                        {generated.emoji}
                        <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => copyToClipboard(generated.emoji, "Emoji")}>
                            <Copy className="w-3 h-3" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
      </Card>

      {/* Content Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-5 bg-card/50 border-border">
            <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-sm text-muted-foreground uppercase">Meme Lore</h3>
                <Button variant="ghost" size="sm" onClick={() => copyToClipboard(generated.lore, "Lore")}><Copy className="w-3 h-3" /></Button>
            </div>
            <p className="text-sm whitespace-pre-wrap font-medium">{generated.lore}</p>
        </Card>

        <Card className="p-5 bg-card/50 border-border">
            <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-sm text-muted-foreground uppercase">Tokenomics</h3>
                <Button variant="ghost" size="sm" onClick={() => copyToClipboard(generated.tokenomics, "Tokenomics")}><Copy className="w-3 h-3" /></Button>
            </div>
            <p className="text-sm whitespace-pre-wrap font-mono text-muted-foreground">{generated.tokenomics}</p>
        </Card>
        
        <Card className="p-5 bg-card/50 border-border">
            <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-sm text-muted-foreground uppercase">Twitter Bio</h3>
                <Button variant="ghost" size="sm" onClick={() => copyToClipboard(generated.twitter, "Twitter")}><Copy className="w-3 h-3" /></Button>
            </div>
            <p className="text-sm whitespace-pre-wrap">{generated.twitter}</p>
        </Card>

        <Card className="p-5 bg-card/50 border-border">
            <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-sm text-muted-foreground uppercase">Telegram Msg</h3>
                <Button variant="ghost" size="sm" onClick={() => copyToClipboard(generated.telegram, "Telegram")}><Copy className="w-3 h-3" /></Button>
            </div>
            <p className="text-sm whitespace-pre-wrap">{generated.telegram}</p>
        </Card>
      </div>

      {/* Contract Section */}
      <Card className="p-0 border-border overflow-hidden flex flex-col">
        <div className="p-4 border-b border-border bg-muted/30 flex items-center justify-between">
            <h3 className="font-display font-bold flex items-center gap-2">
                <Terminal className="w-4 h-4 text-accent" /> Smart Contract
            </h3>
            <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => copyToClipboard(generated.contract, "Contract Code")}>
                    Copy Code
                </Button>
            </div>
        </div>
        <div className="bg-[#0d1117] p-4">
            <Textarea 
                value={generated.contract} 
                readOnly 
                className="bg-transparent border-none text-xs font-mono text-slate-300 h-[300px] focus-visible:ring-0 resize-none p-0"
            />
        </div>
        <div className="p-2 bg-accent/10 text-accent text-xs text-center border-t border-accent/20">
            ⚠️ This code is for educational/mockup purposes. Always audit before mainnet deployment.
        </div>
      </Card>
    </div>
  );
}
