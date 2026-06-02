import React, { useState } from "react";
import { BrandProfile } from "../types";
import { Sparkles, Compass, Palette, ShieldCheck, Settings } from "lucide-react";

interface BrandWizardsProps {
  onGenerate: (profile: BrandProfile, type: "vector" | "image") => void;
  isLoading: boolean;
}

const INDUSTRIES = [
  "Finance & Trust",
  "Technology & AI",
  "Creative Studio",
  "Eco & Horticulture",
  "Wellness & Healing",
  "Food & Beverage",
  "E-Commerce & Retail",
];

const VALUES_PRESETS = [
  "Minimalist", "High-Tech", "Playful", "Corporate & Reliable",
  "Eco-Friendly", "Bold & Radical", "Futuristic", "Elegant & Royal",
  "Organic", "Innovative"
];

const PRESET_PALETTES = [
  { name: "Cyberpunk Grid", desc: "Neon Turquoise & Electric Magenta", colors: ["#00f5ff", "#ff007f"] },
  { name: "Sunset Gold", desc: "Aurora Purple & Matte Peach", colors: ["#7c3aed", "#f97316"] },
  { name: "Forest Satori", desc: "Deep Sage & Highland Gold", colors: ["#065f46", "#f59e0b"] },
  { name: "Monolith Slate", desc: "Charcoal Obsidian & Silver Metallic", colors: ["#1e293b", "#cbd5e1"] },
  { name: "Cosmic Neon", desc: "Space Indigo & Solar Yellow", colors: ["#4f46e5", "#eab308"] },
];

const STYLE_THEMES = [
  { id: "abstract", label: "Abstract Geometry", desc: "Pure overlapping vector shapes & continuous curves" },
  { id: "monogram", label: "Interlocking Lettermark", desc: "Elegant typographic monogram based on the company's initials" },
  { id: "shield", label: "Shield of Trust", desc: "Clean corporate seal or protection emblem" },
  { id: "circuit", label: "Tech Circuitry Node", desc: "Precision line-art endpoints representing data and connectivity" },
  { id: "leaves", label: "Organic Flowing Harmony", desc: "Graceful curves resembling waves, leaves, or human harmony" },
];

export default function BrandWizards({ onGenerate, isLoading }: BrandWizardsProps) {
  const [profile, setProfile] = useState<BrandProfile>({
    companyName: "",
    tagline: "",
    industry: INDUSTRIES[1],
    values: ["Innovative", "Minimalist"],
    styleTheme: STYLE_THEMES[0].label,
    colorPalette: PRESET_PALETTES[0].name + " (" + PRESET_PALETTES[0].desc + ")",
    additionalDetails: "",
  });

  const toggleValue = (val: string) => {
    setProfile(prev => {
      const exists = prev.values.includes(val);
      const nextValues = exists 
        ? prev.values.filter(v => v !== val)
        : [...prev.values, val];
      return { ...prev, values: nextValues };
    });
  };

  const selectPalette = (pal: typeof PRESET_PALETTES[0]) => {
    setProfile(prev => ({ 
      ...prev, 
      colorPalette: `${pal.name} (${pal.desc})` 
    }));
  };

  const selectTheme = (label: string) => {
    setProfile(prev => ({ ...prev, styleTheme: label }));
  };

  const handleSubmit = (e: React.FormEvent, type: "vector" | "image") => {
    e.preventDefault();
    if (!profile.companyName.trim()) return;
    onGenerate(profile, type);
  };

  return (
    <div id="brand-wizard-container" className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-6 shadow-2xl space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-lg font-sans font-bold text-slate-100 flex items-center gap-2">
          <Compass className="w-5 h-5 text-indigo-400" />
          Brand Profile Wizard
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Tell us about your brand. Our AI-driven vector engine will craft customizable logo assets.
        </p>
      </div>

      <form className="space-y-6">
        {/* Core Identity */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-slate-500 font-bold block">COMPANY NAME *</label>
            <input
              id="input-company-name"
              type="text"
              required
              placeholder="e.g. Apex Dynamics"
              value={profile.companyName}
              onChange={e => setProfile(p => ({ ...p, companyName: e.target.value }))}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500/80 transition-all font-sans"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-slate-500 font-bold block">TAGLINE & Slogan</label>
            <input
              id="input-tagline"
              type="text"
              placeholder="e.g. Navigating the Future"
              value={profile.tagline}
              onChange={e => setProfile(p => ({ ...p, tagline: e.target.value }))}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500/80 transition-all font-sans"
            />
          </div>
        </div>

        {/* Industry Sector Dropdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-slate-500 font-bold block">INDUSTRY SECTOR</label>
            <select
              id="select-industry"
              value={profile.industry}
              onChange={e => setProfile(p => ({ ...p, industry: e.target.value }))}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/80 transition-all font-sans"
            >
              {INDUSTRIES.map(ind => (
                <option key={ind} value={ind} className="bg-neutral-900 text-slate-200">{ind}</option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-xs uppercase tracking-widest text-slate-500 font-bold block flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-indigo-400" />
              COLOR PALETTE (SELECTED: {profile.colorPalette.split(" ")[0]})
            </label>
            <div className="flex flex-wrap gap-2">
              {PRESET_PALETTES.map(pal => {
                const isSelected = profile.colorPalette.startsWith(pal.name);
                return (
                  <button
                    id={`palette-btn-${pal.name}`}
                    key={pal.name}
                    type="button"
                    onClick={() => selectPalette(pal)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      isSelected 
                        ? "bg-indigo-500/10 border-indigo-500/60 text-indigo-400"
                        : "bg-black border-white/5 text-slate-400 hover:border-white/10 hover:text-slate-200"
                    }`}
                  >
                    <span className="flex gap-0.5">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: pal.colors[0] }} />
                      <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: pal.colors[1] }} />
                    </span>
                    {pal.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Brand Values Multi-Select */}
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-slate-500 font-bold block">BRAND VIBE & VALUES (CHOOSE MULTIPLE)</label>
          <div className="flex flex-wrap gap-2">
            {VALUES_PRESETS.map(val => {
              const isSelected = profile.values.includes(val);
              return (
                <button
                  id={`value-chip-${val}`}
                  key={val}
                  type="button"
                  onClick={() => toggleValue(val)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all border ${
                    isSelected 
                      ? "bg-indigo-500/10 border-indigo-500/50 text-indigo-300"
                      : "bg-black border-white/5 text-slate-400 hover:border-white/10 hover:text-slate-200"
                  }`}
                >
                  {val}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stylistic Themes Cards */}
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-slate-500 font-bold block">STYLISTIC MOTIF THEME</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {STYLE_THEMES.map(theme => {
              const isSelected = profile.styleTheme === theme.label;
              return (
                <button
                  id={`theme-card-${theme.id}`}
                  key={theme.id}
                  type="button"
                  onClick={() => selectTheme(theme.label)}
                  className={`text-left p-3.5 rounded-xl border transition-all flex flex-col justify-between h-full ${
                    isSelected 
                      ? "bg-indigo-500/10 border-indigo-500/60 shadow-lg"
                      : "bg-black border-white/5 hover:border-white/10"
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold text-slate-100 flex items-center gap-1">
                      {theme.label}
                    </span>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                      {theme.desc}
                    </p>
                  </div>
                  {isSelected && (
                    <span className="text-[9px] uppercase font-mono mt-3 self-end text-indigo-400 font-bold tracking-wider">
                      Selected Motif
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Text / Freeform Details */}
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-slate-500 font-bold block">ADDITIONAL DETAILS</label>
          <textarea
            id="textarea-additional-details"
            rows={2}
            placeholder="e.g. Include a stylized hummingbird, fine concentric circles, sleek vector curves..."
            value={profile.additionalDetails}
            onChange={e => setProfile(p => ({ ...p, additionalDetails: e.target.value }))}
            className="w-full bg-black border border-white/10 rounded-xl p-4 text-sm text-slate-300 placeholder-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500/80 transition-all font-sans resize-none"
          />
        </div>

         {/* Submit Blocks */}
        <div className="flex flex-col sm:flex-row gap-3 pt-3">
          <button
            id="btn-generate-vector"
            type="button"
            disabled={isLoading || !profile.companyName.trim()}
            onClick={e => handleSubmit(e, "vector")}
            className="flex-1 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 active:scale-95 disabled:scale-100 disabled:opacity-50 disabled:cursor-not-allowed text-white font-sans font-bold text-sm py-4 px-4 rounded-xl shadow-xl shadow-indigo-600/10 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-indigo-100 animate-pulse" />
            Generate Vector SVG Logo (Bestseller)
          </button>

          <button
            id="btn-generate-image"
            type="button"
            disabled={isLoading || !profile.companyName.trim()}
            onClick={e => handleSubmit(e, "image")}
            className="flex-1 bg-black border border-white/10 hover:bg-neutral-900 active:scale-95 disabled:scale-100 disabled:opacity-50 disabled:cursor-not-allowed text-indigo-400 hover:text-indigo-300 font-sans font-semibold text-sm py-4 px-4 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <Settings className="w-4 h-4" />
            Generate Cinematic Art Logo (Imagen)
          </button>
        </div>
      </form>
    </div>
  );
}
