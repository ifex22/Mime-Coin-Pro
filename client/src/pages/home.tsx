import { useMemeGenerator } from "@/hooks/use-meme-generator";
import { GeneratorControls } from "@/components/meme/generator-controls";
import { BrandDisplay } from "@/components/meme/brand-display";
import { VisualAssets } from "@/components/meme/visual-assets";
import { TokenServices } from "@/components/meme/token-services";
import { Launchpad } from "@/components/meme/launchpad";
import { Rocket, Sparkles } from "lucide-react";
import { useState } from "react";

import { Link } from "wouter";

export default function Home() {
  const { inputs, generated, generateAll } = useMemeGenerator();
  const [isPaid, setIsPaid] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans pb-20 relative">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
                <Rocket className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-display font-bold tracking-tight">
              Meme Coin <span className="text-primary">Pro</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-xs text-muted-foreground hidden sm:block">
                Generator & Branding Kit v2.0 (Degenerate Edition)
            </div>
            <Link href="/admin" className="text-xs text-muted-foreground/50 hover:text-primary transition-colors">
                Admin
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Controls */}
          <div className="lg:col-span-3 space-y-6">
            <GeneratorControls 
                inputs={inputs} 
                onGenerate={generateAll} 
                onRandomize={() => {
                    inputs.setSeed("");
                    generateAll();
                }}
            />
            
            <div className="text-xs text-muted-foreground p-4 border border-border rounded-lg bg-card/30">
                <h4 className="font-bold mb-1 flex items-center gap-1"><Sparkles className="w-3 h-3" /> Pro Tip</h4>
                <p>Use "Weird" style for Solana/Base vibes. "Classic" is better for BSC/Eth.</p>
            </div>
          </div>

          {/* Center Column: Brand Display */}
          <div className="lg:col-span-6 space-y-6">
            <BrandDisplay generated={generated} />
          </div>

          {/* Right Column: Visuals */}
          <div className="lg:col-span-3 space-y-6">
             <VisualAssets 
                name={generated.name}
                symbol={generated.symbol}
                emoji={generated.emoji}
                headline={generated.headline}
                lore={generated.lore}
                tokenomics={generated.tokenomics}
                contract={generated.contract}
                treasuryWallet={inputs.treasuryWallet}
                customImage={inputs.customImage}
                isPaid={isPaid}
                setIsPaid={setIsPaid}
             />
          </div>

          {/* Bottom Section: Token Services */}
          <div className="lg:col-span-12 border-t border-border pt-8 mt-4">
            <TokenServices treasuryWallet={inputs.treasuryWallet} />
          </div>

          {/* Final Section: Launchpad */}
          <div className="lg:col-span-12 max-w-4xl mx-auto w-full pt-8">
             <Launchpad 
                treasuryWallet={inputs.treasuryWallet}
                isPaid={isPaid}
                setIsPaid={setIsPaid}
             />
          </div>

        </div>
      </main>
    </div>
  );
}
