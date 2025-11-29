import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Card } from "@/components/ui/card";
import { RefreshCw, Zap } from "lucide-react";
import { useMemeGenerator } from "@/hooks/use-meme-generator";

interface GeneratorControlsProps {
  inputs: ReturnType<typeof useMemeGenerator>["inputs"];
  onGenerate: () => void;
  onRandomize: () => void;
}

export function GeneratorControls({ inputs, onGenerate, onRandomize }: GeneratorControlsProps) {
  return (
    <aside className="space-y-6">
      <Card className="p-5 bg-card/50 border-border backdrop-blur-sm">
        <h2 className="font-display font-bold text-xl mb-4 text-primary flex items-center gap-2">
          <Zap className="w-5 h-5" /> Quick Gen
        </h2>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Seed Keyword (Optional)</Label>
            <Input 
              placeholder="e.g. Moon, Doge, Safe" 
              value={inputs.seed}
              onChange={(e) => inputs.setSeed(e.target.value)}
              className="bg-background/50"
            />
          </div>

          <div className="space-y-2">
            <Label>Emoji Style</Label>
            <Select value={inputs.style} onValueChange={inputs.setStyle}>
              <SelectTrigger className="bg-background/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="classic">Classic (🐶 🚀)</SelectItem>
                <SelectItem value="weird">Weird (👾 💀)</SelectItem>
                <SelectItem value="animals">Animals (🦍 🐐)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Custom Logo (Optional)</Label>
            <Input 
                type="file" 
                accept="image/*"
                className="bg-background/50 cursor-pointer text-xs"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                        const reader = new FileReader();
                        reader.onload = (ev) => {
                            inputs.setCustomImage(ev.target?.result as string);
                        };
                        reader.readAsDataURL(file);
                    }
                }}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2">
            <Button onClick={onGenerate} className="bg-primary text-primary-foreground hover:bg-primary/90">
              Generate All
            </Button>
            <Button onClick={onRandomize} variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" /> Random
            </Button>
          </div>
        </div>
      </Card>

      <Card className="p-5 bg-card/50 border-border backdrop-blur-sm">
        <h2 className="font-display font-bold text-lg mb-4">Tokenomics</h2>
        <div className="space-y-4">
            
          <div className="space-y-2">
            <Label>Token Name Override</Label>
            <Input 
                placeholder="Auto-generated if empty" 
                value={inputs.tokenNameOverride}
                onChange={(e) => inputs.setTokenNameOverride(e.target.value)}
                className="bg-background/50"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-2">
                <Label>Symbol</Label>
                <Input 
                    placeholder="SYM" 
                    value={inputs.tokenSymbolOverride}
                    onChange={(e) => inputs.setTokenSymbolOverride(e.target.value)}
                    className="bg-background/50 font-mono"
                />
            </div>
            <div className="space-y-2">
                <Label>Supply</Label>
                <Input 
                    placeholder="1000000" 
                    value={inputs.tokenSupply}
                    onChange={(e) => inputs.setTokenSupply(e.target.value)}
                    className="bg-background/50 font-mono"
                />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Description / Tagline</Label>
            <Textarea 
                placeholder="Enter your token's tagline or short description..." 
                value={inputs.descriptionOverride}
                onChange={(e) => inputs.setDescriptionOverride(e.target.value)}
                className="bg-background/50 h-20 resize-none"
            />
          </div>
        </div>
      </Card>

      <Card className="p-5 bg-card/50 border-border backdrop-blur-sm">
        <h2 className="font-display font-bold text-lg mb-4">Contract Options</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="tax-mode">Include Tax/Liquidity?</Label>
            <Switch 
                id="tax-mode"
                checked={inputs.includeTax}
                onCheckedChange={inputs.setIncludeTax}
            />
          </div>

          <div className="space-y-2">
            <Label>Marketing Wallet</Label>
            <Input 
                placeholder="0x..." 
                value={inputs.marketingWallet}
                onChange={(e) => inputs.setMarketingWallet(e.target.value)}
                className="bg-background/50 font-mono text-xs"
            />
          </div>

          <div className="space-y-2">
            <Label>Ownership</Label>
            <Select value={inputs.ownership} onValueChange={inputs.setOwnership}>
              <SelectTrigger className="bg-background/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="renounce">Renounced</SelectItem>
                <SelectItem value="ownable">Ownable</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>
    </aside>
  );
}
