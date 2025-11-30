import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { APP_CONFIG } from "@/config";
import { toast } from "@/hooks/use-toast";
import { Lock, Save, RotateCcw } from "lucide-react";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  
  // Config State
  const [basePrice, setBasePrice] = useState(APP_CONFIG.PAYMENT_AMOUNT_SOL.toString());
  const [proPrice, setProPrice] = useState(APP_CONFIG.PRO_FEATURES_PRICE_SOL.toString());
  const [treasuryWallet, setTreasuryWallet] = useState(APP_CONFIG.TREASURY_WALLET);

  const handleLogin = () => {
    if (password === "34028") {
      setIsAuthenticated(true);
      toast({ title: "Admin Access Granted" });
    } else {
      toast({ title: "Access Denied", variant: "destructive" });
    }
  };

  const handleSave = () => {
    const newConfig = {
      PAYMENT_AMOUNT_SOL: parseFloat(basePrice),
      PRO_FEATURES_PRICE_SOL: parseFloat(proPrice),
      TREASURY_WALLET: treasuryWallet
    };
    
    localStorage.setItem('app_config_override', JSON.stringify(newConfig));
    toast({ title: "Configuration Saved", description: "Reloading to apply changes..." });
    
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  const handleReset = () => {
    localStorage.removeItem('app_config_override');
    toast({ title: "Configuration Reset", description: "Restoring defaults..." });
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  const enableFreeMode = () => {
    setBasePrice("0");
    setProPrice("0");
    toast({ title: "Free Mode Selected", description: "Click Save to apply." });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5" /> Admin Login
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Access Token</Label>
              <Input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="Enter token..."
              />
            </div>
            <Button onClick={handleLogin} className="w-full">Login</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6 md:p-12">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold font-display">Admin Dashboard</h1>
          <Button variant="outline" onClick={() => setIsAuthenticated(false)}>Logout</Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Pricing Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Base Price (SOL)</Label>
                <Input 
                  type="number" 
                  step="0.01"
                  value={basePrice} 
                  onChange={(e) => setBasePrice(e.target.value)} 
                />
              </div>
              <div className="space-y-2">
                <Label>Pro Bundle Price (SOL)</Label>
                <Input 
                  type="number" 
                  step="0.01"
                  value={proPrice} 
                  onChange={(e) => setProPrice(e.target.value)} 
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Treasury Wallet</Label>
              <Input 
                value={treasuryWallet} 
                onChange={(e) => setTreasuryWallet(e.target.value)} 
              />
            </div>

            <div className="flex gap-4 pt-4">
              <Button onClick={handleSave} className="flex-1">
                <Save className="w-4 h-4 mr-2" /> Save Changes
              </Button>
              <Button onClick={enableFreeMode} variant="secondary">
                Set Free Mode
              </Button>
              <Button onClick={handleReset} variant="destructive" size="icon">
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="text-sm text-muted-foreground">
          <p>Note: Changes are saved to your browser's local storage.</p>
        </div>
      </div>
    </div>
  );
}
