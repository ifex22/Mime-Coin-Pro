import { useState, useCallback, useEffect } from "react";
import { ADJ, ANIM, COIN, EMOJI_CLASSIC, EMOJI_WEIRD, EMOJI_ANIMALS } from "../lib/generator-data";
import { generateContractCode } from "../lib/solidity-template";
import { APP_CONFIG } from "../config";

function pick(arr: string[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function useMemeGenerator() {
  // Inputs
  const [seed, setSeed] = useState("");
  const [style, setStyle] = useState("classic");
  const [tokenNameOverride, setTokenNameOverride] = useState("");
  const [tokenSymbolOverride, setTokenSymbolOverride] = useState("");
  const [descriptionOverride, setDescriptionOverride] = useState("");
  const [tokenSupply, setTokenSupply] = useState("1000000000");
  const [decimals, setDecimals] = useState("18");
  const [includeTax, setIncludeTax] = useState(false);
  const [marketingWallet, setMarketingWallet] = useState("");
  const [ownership, setOwnership] = useState("renounce");
  const [customImage, setCustomImage] = useState<string | null>(null);
  
  // Use hardcoded wallet from config for security
  const treasuryWallet = APP_CONFIG.TREASURY_WALLET;

  // Generated Outputs
  const [generated, setGenerated] = useState({
    name: "",
    symbol: "",
    emoji: "",
    lore: "",
    tokenomics: "",
    twitter: "",
    telegram: "",
    headline: "",
    roadmap: "",
    contract: ""
  });

  const generateAll = useCallback(() => {
    let adj = pick(ADJ);
    let anim = pick(ANIM);
    
    if (seed) {
      if (Math.random() < 0.6) anim = seed.charAt(0).toUpperCase() + seed.slice(1);
      else adj = seed.charAt(0).toUpperCase() + seed.slice(1);
    }

    const baseName = `${adj} ${anim} ${pick(COIN)}`;
    const name = tokenNameOverride.trim() || baseName;
    
    let baseSymbol = name.split(" ").map((s) => s[0]).join("").toUpperCase().slice(0, 5);
    if (baseSymbol.length < 3) baseSymbol = (baseSymbol + pick(COIN)).toUpperCase().slice(0, 4);
    const symbol = tokenSymbolOverride.trim() || baseSymbol;

    let emojiPool = style === "weird" ? EMOJI_WEIRD : style === "animals" ? EMOJI_ANIMALS : EMOJI_CLASSIC;
    const emoji = pick(emojiPool);

    const lore = `${emoji} ${name} was born from chaos and memes.\nIt’s community-first, absurd, and built to make people laugh — and maybe moon.`;
    
    const tokenomics = `Total Supply: ${tokenSupply}\nDecimals: ${decimals}\nOwnership: ${ownership}\nMarketing wallet: ${marketingWallet || "None"}`;
    
    const twitter = `${emoji} ${name} — the meme coin that refuses to be serious. 🚀\nJoin our community.`;
    const telegram = `${emoji} Welcome to ${name} official group!\nRules: No scams, no doxxing, only memes and vibes.`;
    const headline = descriptionOverride.trim() || `${emoji} ${name} — memeiﬁed on-chain chaos.`;
    const roadmap = `Phase 1 — Launch: Contract, Website, Meme-push\nPhase 2 — Grow: Listing + Partnerships\nPhase 3 — Moon: Community & Merch`;

    const contract = generateContractCode(name, symbol, tokenSupply, includeTax, marketingWallet, ownership);

    setGenerated({
      name,
      symbol,
      emoji,
      lore,
      tokenomics,
      twitter,
      telegram,
      headline,
      roadmap,
      contract
    });
  }, [seed, style, tokenNameOverride, tokenSymbolOverride, tokenSupply, decimals, includeTax, marketingWallet, ownership]);

  // Initial generation
  useEffect(() => {
    generateAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  return {
    inputs: {
      seed, setSeed,
      style, setStyle,
      tokenNameOverride, setTokenNameOverride,
      tokenSymbolOverride, setTokenSymbolOverride,
      descriptionOverride, setDescriptionOverride,
      tokenSupply, setTokenSupply,
      decimals, setDecimals,
      includeTax, setIncludeTax,
      marketingWallet, setMarketingWallet,
      ownership, setOwnership,
      customImage, setCustomImage,
      treasuryWallet // Read-only exposed
    },
    generated,
    generateAll
  };
}
