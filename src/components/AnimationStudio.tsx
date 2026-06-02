import React from "react";
import { AnimationSettings, AnimationPreset } from "../types";
import { Play, Zap, Compass, Grid, Sparkles, Sliders, Layers } from "lucide-react";

interface AnimationStudioProps {
  settings: AnimationSettings;
  onChange: (settings: AnimationSettings) => void;
  primaryColors: string[];
}

const PRESETS: { value: AnimationPreset; label: string; desc: string }[] = [
  { value: "blueprint", label: "Blueprint Draw", desc: "Outlines draw dynamically from vectors, morphing into solid color fills" },
  { value: "kinetic", label: "Kinetic Spin", desc: "Rotates orbital tracks clockwise while swinging structural centerpiece nodes" },
  { value: "glow", label: "Glow Breathe", desc: "Subtle continuous light pulsations matched with soft blurring glowing blooms" },
  { value: "bounce", label: "Bouncy Spring", desc: "Staggered spring scale elements snapping in sequence from the center" },
  { value: "cyber", label: "Cyber Glitch", desc: "High-voltage neon strobes and high-speed tech rotational spins" },
  { value: "float", label: "Wavy Float", desc: "Silky, counter-point weight drift and soft vertical 3D swings" },
];

const BACKGROUNDS = [
  { id: "transparent", label: "Transparent", class: "bg-transparent border border-slate-800" },
  { id: "midnight", label: "Midnight Velvet", class: "bg-slate-950 text-slate-100" },
  { id: "studio-light", label: "Studio White", class: "bg-slate-50 text-slate-950" },
  { id: "grid", label: "Architect Grid", class: "bg-slate-950 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px]" },
  { id: "cosmic-radial", label: "Cosmic Orb", class: "bg-slate-950 bg-[radial-gradient(ellipse_60%_60%_at_50%_40%,#1e1b4b_0%,#020617_100%)]" },
];

export default function AnimationStudio({ settings, onChange, primaryColors }: AnimationStudioProps) {
  
  const updateSetting = <K extends keyof AnimationSettings>(key: K, value: AnimationSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  const glowColor = primaryColors[0] || "#6366f1";

  return (
    <div id="animation-studio-panel" className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-6 shadow-2xl space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-lg font-sans font-bold text-slate-100 flex items-center gap-2">
          <Sliders className="w-5 h-5 text-indigo-400" />
          Motion Studio Controls
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Customize the motion physics and studio scenery of your AI designed branding.
        </p>
      </div>

      {/* Preset Picker */}
      <div className="space-y-3">
        <label className="text-xs uppercase tracking-widest text-slate-500 font-bold block">
          ANIMATION ENGINE
        </label>
        <div className="grid grid-cols-1 gap-2">
          {PRESETS.map((p) => {
            const isSelected = settings.presetName === p.value;
            return (
              <button
                id={`preset-btn-${p.value}`}
                key={p.value}
                onClick={() => updateSetting("presetName", p.value)}
                className={`text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${
                  isSelected 
                    ? "bg-indigo-500/10 border-indigo-500/60 shadow-md ring-1 ring-indigo-500/20"
                    : "bg-black border-white/5 hover:border-white/10"
                }`}
              >
                <div className={`p-2 rounded-lg ${isSelected ? "bg-indigo-600 text-white" : "bg-neutral-900 text-slate-400"}`}>
                  {p.value === "blueprint" && <Grid className="w-4 h-4" />}
                  {p.value === "kinetic" && <Zap className="w-4 h-4" />}
                  {p.value === "glow" && <Sparkles className="w-4 h-4" />}
                  {p.value === "bounce" && <Play className="w-4 h-4" />}
                  {p.value === "cyber" && <Compass className="w-4 h-4" />}
                  {p.value === "float" && <Sliders className="w-4 h-4" />}
                </div>
                <div>
                  <h4 className={`text-xs font-bold ${isSelected ? "text-indigo-400" : "text-slate-200"}`}>{p.label}</h4>
                  <p className="text-[10.5px] text-slate-500 mt-0.5 leading-relaxed">{p.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Sliders */}
      <div className="space-y-4 pt-4 border-t border-white/10">
        {/* Speed Slider */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs uppercase tracking-widest text-slate-500 font-bold">
            <span>Pulse Intensity / Speed</span>
            <span className="text-indigo-400 font-bold">{settings.speed.toFixed(1)}x</span>
          </div>
          <input
            id="slider-speed"
            type="range"
            min="0.2"
            max="3"
            step="0.1"
            value={settings.speed}
            onChange={(e) => updateSetting("speed", parseFloat(e.target.value))}
            className="w-full accent-indigo-500 bg-black rounded-lg cursor-pointer h-1"
          />
        </div>

        {/* Glow Size */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs uppercase tracking-widest text-slate-500 font-bold">
            <span>Bloom glow range</span>
            <span className="text-indigo-400 font-bold">{settings.glow}px</span>
          </div>
          <input
            id="slider-glow"
            type="range"
            min="0"
            max="45"
            step="5"
            value={settings.glow}
            onChange={(e) => updateSetting("glow", parseInt(e.target.value))}
            className="w-full accent-indigo-500 bg-black rounded-lg cursor-pointer h-1"
            style={{ 
              boxShadow: settings.glow > 0 ? `0 0 ${settings.glow / 2}px ${glowColor}30` : undefined 
            }}
          />
        </div>

        {/* Backdrop Styles */}
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-slate-500 font-bold block">STUDIO SCENERY</label>
          <div className="grid grid-cols-2 gap-2">
            {BACKGROUNDS.map((bg) => {
              const isActive = settings.backgroundStyle === bg.id;
              return (
                <button
                  id={`bg-style-btn-${bg.id}`}
                  key={bg.id}
                  onClick={() => updateSetting("backgroundStyle", bg.id as any)}
                  className={`text-center py-2 px-1.5 rounded-lg text-xs font-semibold cursor-pointer border transition-all ${
                    isActive 
                      ? "bg-indigo-500/10 border-indigo-500/60 text-indigo-400 font-bold"
                      : "bg-black border-white/5 text-slate-400 hover:border-white/10 hover:text-slate-200"
                  }`}
                >
                  {bg.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mouse Tilt Reactivity */}
        <div className="flex justify-between items-center pt-2">
          <label className="text-xs uppercase tracking-widest text-slate-500 font-bold">INTERACTIVE CURSOR TILT</label>
          <button
            id="btn-toggle-tilt"
            onClick={() => updateSetting("interactive", !settings.interactive)}
            className={`w-12 h-6 rounded-full p-1 transition-all duration-300 flex items-center ${
              settings.interactive ? "bg-indigo-600 justify-end" : "bg-black justify-start border border-white/5"
            }`}
          >
            <span className="w-4 h-4 bg-slate-100 rounded-full shadow-md" />
          </button>
        </div>
      </div>
    </div>
  );
}
