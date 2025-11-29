import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, Lock, Rocket, Globe, Copy, Check, Terminal } from "lucide-react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { PaymentModal } from "./payment-modal";
import { toast } from "@/hooks/use-toast";
import { APP_CONFIG } from "@/config";

interface VisualAssetsProps {
  name: string;
  symbol: string;
  emoji: string;
  headline: string;
  lore: string;
  tokenomics: string;
  contract: string;
  treasuryWallet?: string;
  customImage: string | null;
  isPaid: boolean;
  setIsPaid: (paid: boolean) => void;
}

export function VisualAssets({ name, symbol, emoji, headline, lore, tokenomics, contract, treasuryWallet, customImage, isPaid, setIsPaid }: VisualAssetsProps) {
  const logoCanvasRef = useRef<HTMLCanvasElement>(null);
  const posterCanvasRef = useRef<HTMLCanvasElement>(null);

  // Draw Logo
  useEffect(() => {
    const canvas = logoCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background
    ctx.fillStyle = "#0f172a"; // slate-900
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (customImage) {
        // Draw Custom Image
        const img = new Image();
        img.src = customImage;
        img.onload = () => {
            // Crop to circle
            ctx.save();
            ctx.beginPath();
            ctx.arc(canvas.width / 2, canvas.height / 2 - 20, 80, 0, Math.PI * 2);
            ctx.closePath();
            ctx.clip();
            ctx.drawImage(img, canvas.width / 2 - 80, canvas.height / 2 - 100, 160, 160);
            ctx.restore();
            
            // Symbol text below
            ctx.font = "bold 28px Inter, sans-serif";
            ctx.fillStyle = "#fff";
            ctx.textAlign = "center";
            ctx.fillText(symbol, canvas.width / 2, canvas.height - 30);
        };
    } else {
        // Draw Generated Emoji
        // Circle
        ctx.fillStyle = "#7c3aed"; // primary purple
        ctx.beginPath();
        ctx.arc(canvas.width / 2, canvas.height / 2 - 20, 80, 0, Math.PI * 2);
        ctx.fill();

        // Emoji
        ctx.font = "72px serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "#fff";
        ctx.fillText(emoji, canvas.width / 2, canvas.height / 2 - 10);

        // Symbol
        ctx.font = "bold 28px Inter, sans-serif";
        ctx.fillStyle = "#fff";
        ctx.fillText(symbol, canvas.width / 2, canvas.height - 30);
    }
  }, [name, symbol, emoji, customImage]);

  // Draw Poster
  useEffect(() => {
    const canvas = posterCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Gradient Background
    const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    g.addColorStop(0, "#0f172a");
    g.addColorStop(1, "#7c3aed");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (customImage) {
        const img = new Image();
        img.src = customImage;
        img.onload = () => {
            ctx.save();
            ctx.beginPath();
            ctx.arc(canvas.width / 2, 150, 80, 0, Math.PI * 2);
            ctx.closePath();
            ctx.clip();
            ctx.drawImage(img, canvas.width / 2 - 80, 70, 160, 160);
            ctx.restore();
            drawPosterText(ctx, canvas, name, headline);
        };
    } else {
        // Big Emoji
        ctx.font = "120px serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(255,255,255,0.95)";
        ctx.fillText(emoji, canvas.width / 2, 160);
        drawPosterText(ctx, canvas, name, headline);
    }
  }, [name, emoji, headline, customImage]);

  const drawPosterText = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, name: string, headline: string) => {
    // Name
    ctx.font = "bold 36px Space Grotesk, sans-serif";
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.fillText(name, canvas.width / 2, 260);

    // Headline Box
    ctx.fillStyle = "rgba(0,0,0,0.4)";
    ctx.fillRect(canvas.width / 4, 300, canvas.width / 2, 70);
    
    // Headline Text
    ctx.fillStyle = "#fff";
    ctx.font = "18px Inter, sans-serif";
    ctx.fillText(headline, canvas.width / 2, 342);
  };

  const downloadLogo = () => {
    logoCanvasRef.current?.toBlob((blob) => {
      if (blob) saveAs(blob, `${symbol || "logo"}.png`);
    });
  };

  const downloadPoster = () => {
    posterCanvasRef.current?.toBlob((blob) => {
      if (blob) saveAs(blob, `${symbol || "poster"}_poster.png`);
    });
  };

  const downloadBrandZip = async () => {
    const zip = new JSZip();
    
    // Logo
    const logoData = logoCanvasRef.current?.toDataURL("image/png");
    if (logoData) {
        zip.file(`${symbol || "logo"}.png`, logoData.split(",")[1], { base64: true });
    }

    // Poster
    const posterData = posterCanvasRef.current?.toDataURL("image/png");
    if (posterData) {
        zip.file(`${symbol || "poster"}.png`, posterData.split(",")[1], { base64: true });
    }

    // Contract
    zip.file(`${symbol || "token"}.sol`, contract);

    // Metadata
    const meta = { name, symbol, description: headline, emoji, lore, tokenomics };
    zip.file("metadata.json", JSON.stringify(meta, null, 2));

    const content = await zip.generateAsync({ type: "blob" });
    saveAs(content, `${symbol || "branding"}-kit.zip`);
  };

  return (
    <div className="space-y-6">
      
      <Card className="p-4 bg-sidebar border-sidebar-border">
        <h2 className="font-display font-bold mb-4 text-lg">Logo Maker</h2>
        <canvas 
            ref={logoCanvasRef} 
            width={300} 
            height={300} 
            className="w-full bg-black/20 rounded-lg border border-border mb-4"
        />
        <div className="flex gap-2">
          <Button onClick={downloadLogo} variant="outline" className="w-full">
            <Download className="w-4 h-4 mr-2" /> PNG
          </Button>
        </div>
      </Card>

      <Card className="p-4 bg-sidebar border-sidebar-border">
        <h2 className="font-display font-bold mb-4 text-lg">Promo Poster</h2>
        <canvas 
            ref={posterCanvasRef} 
            width={600} 
            height={400} 
            className="w-full bg-black/20 rounded-lg border border-border mb-4"
        />
        <div className="flex gap-2">
          <Button onClick={downloadPoster} variant="outline" className="w-full">
            <Download className="w-4 h-4 mr-2" /> PNG
          </Button>
        </div>
      </Card>

      {isPaid ? (
        <Button onClick={downloadBrandZip} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-bold py-6">
            <Download className="w-5 h-5 mr-2" /> Download Branding Kit (ZIP)
        </Button>
      ) : (
        <PaymentModal 
            treasuryWallet={treasuryWallet}
            onSuccess={() => {
                setIsPaid(true);
                // Auto trigger download after a slight delay so they see the unlock
                setTimeout(downloadBrandZip, 500);
            }}
            trigger={
                <Button className="w-full bg-primary text-white hover:bg-primary/90 font-bold py-6">
                    <Lock className="w-5 h-5 mr-2" /> Unlock Branding Kit ($4.99)
                </Button>
            }
        />
      )}
      
      <p className="text-xs text-muted-foreground text-center">
        Includes: Logo, Poster, .sol Contract, Metadata
      </p>
    </div>
  );
}
