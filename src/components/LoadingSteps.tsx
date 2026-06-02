import React, { useState, useEffect } from "react";
import { Compass, Sparkles, Orbit } from "lucide-react";

interface LoadingStepsProps {
  companyName: string;
  isImageMode: boolean;
}

const VECTOR_STEPS = [
  "Analyzing brand identity and industry sector guidelines...",
  "Structuring color palette parameters (linear gradients & stops)...",
  "Formulating abstract geometric motifs and semantic metaphors...",
  "Drafting centerpiece graphic vectors centered at (250, 200)...",
  "Pairing Google-Font standard displays with optimal tracking scales...",
  "Nesting elements neatly within standard tags (#vector-icon, #vector-bg)...",
  "Optimizing coordinate offsets for seamless structural rotation physics...",
  "Polishing valid, clean XML code blocks...",
];

const IMAGE_STEPS = [
  "Scanning specified aesthetic values and visual tags...",
  "Mapping prompt keywords to Imagen core neural weights...",
  "Formating 3D material models and shadow light angles...",
  "Rendering 1080p centered focal geometry...",
  "Composing high-contrast canvas negative space frames...",
  "Executing noise filters and sharpening path highlights...",
];

export default function LoadingSteps({ companyName, isImageMode }: LoadingStepsProps) {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const steps = isImageMode ? IMAGE_STEPS : VECTOR_STEPS;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStepIdx((prev) => (prev + 1) % steps.length);
    }, 2800);

    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <div id="loading-stage-container" className="flex flex-col items-center justify-center p-8 py-16 bg-[#0f0f0f] border border-white/10 rounded-2xl space-y-6 max-w-2xl mx-auto shadow-2xl">
      <div className="relative flex items-center justify-center animate-none">
        {/* Ring Orbit */}
        <div className="absolute w-20 h-20 rounded-full border border-indigo-550/20 border-t-indigo-500 border-b-violet-500 animate-spin" />
        <div className="absolute w-24 h-24 rounded-full border border-dashed border-white/5 animate-[spin_10s_linear_infinite]" />
        
        {/* Core Pulsar */}
        <div className="w-12 h-12 rounded-full bg-black border border-white/10 flex items-center justify-center relative shadow-lg">
          <Orbit className="w-5 h-5 text-indigo-400 animate-pulse" />
        </div>
      </div>

      <div className="text-center space-y-2">
        <h3 className="text-md font-sans font-bold text-slate-100 flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
          Designing Brand Identity for "{companyName}"
        </h3>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          Gemini is acting as your brand director and lead vector graphic designer to craft a premium, high-impact branding.
        </p>
      </div>

      {/* Progress Trackers */}
      <div className="w-full max-w-md bg-black border border-white/10 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-500">
          <span>PROGRESS TICK</span>
          <span>{currentStepIdx + 1} / {steps.length}</span>
        </div>
        
        {/* Progress Bar indicator */}
        <div className="w-full h-1 bg-[#0a0a0a] rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-1000 ease-out" 
            style={{ width: `${((currentStepIdx + 1) / steps.length) * 100}%` }}
          />
        </div>

        {/* Current task message */}
        <div className="h-6 flex items-center justify-center">
          <p className="text-xs font-mono text-slate-300 text-center select-none animate-pulse">
            {steps[currentStepIdx]}
          </p>
        </div>
      </div>
    </div>
  );
}
