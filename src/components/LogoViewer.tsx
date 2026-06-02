import React, { useState, useRef, useMemo } from "react";
import { LogoDesign, AnimationSettings } from "../types";
import { Download, Code, Clipboard, Check, Share2, AlertCircle, RefreshCw } from "lucide-react";

interface LogoViewerProps {
  logo: LogoDesign;
  settings: AnimationSettings;
  onRegenerate: () => void;
}

export default function LogoViewer({ logo, settings, onRegenerate }: LogoViewerProps) {
  const [copied, setCopied] = useState(false);
  const [showCode, setShowCode] = useState(false);
  
  // Card Tilting Refs & States
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});

  // Compile the style tag contents dynamically
  const animationCSS = useMemo(() => {
    const speed = settings.speed;
    const glow = settings.glow;
    const primaryColor = logo.primaryColors[0] || "#6366f1";
    const preset = settings.presetName;

    return `
      :root {
        --speed: ${speed};
        --glow-val: ${glow}px;
        --primary-accent: ${primaryColor};
      }

      /* Base transform origins */
      #vector-bg, #vector-glow, #vector-icon, #vector-accent {
        transform-origin: 250px 200px;
      }
      #vector-text {
        transform-origin: 250px 380px;
      }
      #vector-tagline {
        transform-origin: 250px 420px;
      }

      ${preset === "blueprint" ? `
        /* Draw & Fill wireframe animation */
        #vector-icon path, #vector-bg path, #vector-accent path, #vector-icon circle, #vector-bg circle, #vector-icon rect {
          stroke-dasharray: 1200;
          stroke-dashoffset: 1200;
          stroke: var(--primary-accent) !important;
          stroke-width: 1.5px !important;
          fill: rgba(0,0,0,0) !important;
          animation: blueprint-draw 4.5s cubic-bezier(0.25, 1, 0.5, 1) forwards;
          animation-duration: calc(4.5s / var(--speed));
        }

        #vector-text, #vector-tagline {
          opacity: 0;
          animation: fade-in-delayed 1.2s ease-out forwards;
          animation-delay: calc(3.2s / var(--speed));
        }

        #vector-glow {
          opacity: 0;
          animation: fade-in-delayed 2s ease-out forwards;
          animation-delay: calc(4s / var(--speed));
        }

        @keyframes blueprint-draw {
          0% {
            stroke-dashoffset: 1200;
          }
          70% {
            stroke-dashoffset: 0;
            fill: rgba(0,0,0,0) !important;
            stroke: var(--primary-accent) !important;
            stroke-width: 1.5px !important;
          }
          100% {
            stroke-dashoffset: 0;
            fill: inherit;
            stroke: inherit;
            stroke-width: inherit;
          }
        }

        @keyframes fade-in-delayed {
          to { opacity: 1; }
        }
      ` : ""}

      ${preset === "kinetic" ? `
        #vector-bg {
          animation: spin-cw 18s linear infinite;
          animation-duration: calc(18s / var(--speed));
        }
        #vector-glow {
          animation: spin-ccw 26s linear infinite;
          animation-duration: calc(26s / var(--speed));
        }
        #vector-icon {
          animation: swing-nodal 4s ease-in-out infinite alternate;
          animation-duration: calc(4s / var(--speed));
        }
        #vector-accent {
          animation: orbit-pulsar 3s ease-in-out infinite alternate;
          animation-duration: calc(3s / var(--speed));
        }
        #vector-text {
          animation: fine-spacing 4s ease-in-out infinite alternate;
          animation-duration: calc(4s / var(--speed));
        }

        @keyframes spin-cw {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-ccw {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes swing-nodal {
          0% { transform: scale(0.96) rotate(-3deg); }
          100% { transform: scale(1.04) rotate(3deg); }
        }
        @keyframes orbit-pulsar {
          0% { transform: scale(0.9); opacity: 0.5; }
          100% { transform: scale(1.1); opacity: 1; }
        }
        @keyframes fine-spacing {
          0% { letter-spacing: -1px; }
          100% { letter-spacing: 2px; }
        }
      ` : ""}

      ${preset === "glow" ? `
        #vector-glow {
          animation: glow-pulse-bloom 4s ease-in-out infinite alternate;
          animation-duration: calc(4s / var(--speed));
        }
        #vector-icon {
          animation: float-base 3.5s ease-in-out infinite alternate;
          animation-duration: calc(3.5s / var(--speed));
          filter: drop-shadow(0 0 var(--glow-val) var(--primary-accent));
        }
        #vector-text, #vector-tagline {
          animation: float-base 3.5s ease-in-out infinite alternate;
          animation-duration: calc(3.5s / var(--speed));
        }

        @keyframes glow-pulse-bloom {
          0% { 
            opacity: 0.3; 
            transform: scale(0.98);
            filter: blur(10px) drop-shadow(0 0 4px var(--primary-accent));
          }
          100% { 
            opacity: 0.9; 
            transform: scale(1.02);
            filter: blur(14px) drop-shadow(0 0 calc(var(--glow-val) * 1.4) var(--primary-accent));
          }
        }
        @keyframes float-base {
          0% { transform: translateY(0px); }
          100% { transform: translateY(-4px); }
        }
      ` : ""}

      ${preset === "bounce" ? `
        #vector-bg {
          animation: bounce-elastic-in 1.4s cubic-bezier(0.175, 0.885, 0.32, 1.25) forwards;
          animation-duration: calc(1.4s / var(--speed));
        }
        #vector-icon {
          animation: bounce-elastic-in 1.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
          animation-duration: calc(1.8s / var(--speed));
          animation-delay: calc(0.1s / var(--speed));
        }
        #vector-glow {
          animation: bounce-elastic-in 2.2s cubic-bezier(0.175, 0.885, 0.32, 1.2) forwards;
          animation-duration: calc(2.2s / var(--speed));
          animation-delay: calc(0.2s / var(--speed));
        }
        #vector-accent {
          animation: bounce-elastic-in 1.6s cubic-bezier(0.175, 0.885, 0.32, 1.2) forwards;
          animation-duration: calc(1.6s / var(--speed));
          animation-delay: calc(0.3s / var(--speed));
        }
        #vector-text {
          animation: slide-up-elastic 1.2s cubic-bezier(0.19, 1, 0.22, 1) forwards;
          animation-duration: calc(1.2s / var(--speed));
          animation-delay: calc(0.4s / var(--speed));
        }
        #vector-tagline {
          animation: slide-up-elastic 1.4s cubic-bezier(0.19, 1, 0.22, 1) forwards;
          animation-duration: calc(1.4s / var(--speed));
          animation-delay: calc(0.5s / var(--speed));
        }

        @keyframes bounce-elastic-in {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes slide-up-elastic {
          0% { transform: translateY(35px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
      ` : ""}

      ${preset === "cyber" ? `
        #vector-icon {
          animation: fast-strobe 0.4s steps(2) infinite alternate;
          animation-duration: calc(0.4s / var(--speed));
          filter: drop-shadow(0 0 var(--glow-val) var(--primary-accent));
        }
        #vector-bg {
          animation: rotate-turbo 5s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
          animation-duration: calc(5s / var(--speed));
        }
        #vector-accent {
          animation: blink-spark 0.6s ease-in-out infinite alternate;
          animation-duration: calc(0.6s / var(--speed));
        }
        #vector-text {
          animation: stretch-typography 5s ease-in-out infinite alternate;
          animation-duration: calc(5s / var(--speed));
        }

        @keyframes fast-strobe {
          0% { transform: translate(1px, -1px) skew(-2deg); }
          100% { transform: translate(-1px, 1px) skew(2deg); }
        }
        @keyframes rotate-turbo {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes blink-spark {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; filter: brightness(1.6); }
        }
        @keyframes stretch-typography {
          0% { letter-spacing: -1.5px; opacity: 0.8; }
          100% { letter-spacing: 4px; opacity: 1; }
        }
      ` : ""}

      ${preset === "float" ? `
        #vector-icon {
          animation: space-float 6s ease-in-out infinite alternate;
          animation-duration: calc(6s / var(--speed));
        }
        #vector-bg {
          animation: space-float-opp 7s ease-in-out infinite alternate;
          animation-duration: calc(7s / var(--speed));
        }
        #vector-accent {
          animation: orbital-float 5s ease-in-out infinite alternate;
          animation-duration: calc(5s / var(--speed));
        }
        #vector-text, #vector-tagline {
          animation: space-float 6s ease-in-out infinite alternate;
          animation-duration: calc(6s / var(--speed));
        }

        @keyframes space-float {
          0% { transform: translateY(0px) rotate(0deg); }
          100% { transform: translateY(-16px) rotate(3deg); }
        }
        @keyframes space-float-opp {
          0% { transform: translateY(0px) rotate(0deg) scale(1); }
          100% { transform: translateY(12px) rotate(-3deg) scale(0.97); }
        }
        @keyframes orbital-float {
          0% { transform: translate(0, 0); }
          100% { transform: translate(8px, -12px); }
        }
      ` : ""}
    `;
  }, [settings.speed, settings.glow, settings.presetName, logo.primaryColors]);

  // Handle 3D Tilt Force based on Mouse Coord
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!settings.interactive || !cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Degrees of tilt (-12 to 12)
    const rotateY = ((x / rect.width) - 0.5) * 24;
    const rotateX = (((y / rect.height) - 0.5) * -24);

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: "transform 0.1s ease-out",
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
      transition: "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
    });
  };

  const downloadSVG = () => {
    if (!logo.svgCode) return;
    // Inject the CSS styles internally inside the SVG before downloading so it works standalone in tabs
    const styledSVG = logo.svgCode.replace(
      "</svg>",
      `<style>${animationCSS}</style></svg>`
    );
    const blob = new Blob([styledSVG], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${logo.logoTitle.toLowerCase().replace(/\s+/g, "-")}-logo.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = () => {
    const textToCopy = logo.isVector ? logo.svgCode || "" : logo.imageUrl || "";
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Get background style matching the active settings
  const getBackgroundClass = () => {
    switch (settings.backgroundStyle) {
      case "midnight": return "bg-[#050505] text-slate-100 border border-white/10";
      case "studio-light": return "bg-white text-slate-950 border border-neutral-200 shadow-md";
      case "grid": return "bg-[#050505] border border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.04)_1.5px,transparent_1.5px)] bg-[size:32px_32px]";
      case "cosmic-radial": return "bg-[#050505] bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08)_0%,#050505_80%)] border border-white/10";
      default: return "bg-transparent border border-white/5";
    }
  };

  return (
    <div id="logo-viewer-stage" className="space-y-6">
      {/* Background injection of computed style */}
      {logo.isVector && logo.svgCode && (
        <style dangerouslySetInnerHTML={{ __html: animationCSS }} />
      )}

      {/* Main Preview Stage Container */}
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={tiltStyle}
        className={`w-full h-[450px] flex items-center justify-center rounded-2xl relative transition-shadow duration-300 select-none overflow-hidden my-4 group ${getBackgroundClass()}`}
      >
        {/* Absolute Background Accent Overlay */}
        <div className="absolute top-4 left-4 font-mono text-[9px] text-slate-500 bg-black/60 px-2.5 py-1 rounded-full border border-white/10 tracking-widest uppercase">
          {logo.isVector ? `Vector Stage (${settings.presetName})` : "Cinematic Art Core"}
        </div>

        {/* Hover Action Indicators */}
        {settings.interactive && (
          <div className="absolute bottom-4 left-4 font-mono text-[9px] text-indigo-400 p-1 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
            3D Spatial Inertia Active
          </div>
        )}

        {/* Logo Render Stage */}
        <div 
          id="vector-graphic-canvas" 
          className="w-[380px] h-[380px] flex items-center justify-center relative select-none"
          style={{
            filter: !logo.isVector && settings.presetName === "glow" ? `drop-shadow(0 0 ${settings.glow}px ${logo.primaryColors[0] || "#4f46e5"})` : undefined,
            animation: !logo.isVector ? (
              settings.presetName === "kinetic" ? "spin-cw 20s linear infinite" :
              settings.presetName === "float" ? "space-float 6s ease-in-out infinite alternate" :
              settings.presetName === "cyber" ? "fast-strobe 0.8s steps(2) infinite alternate" :
              "none"
            ) : undefined
          }}
        >
          {logo.isVector && logo.svgCode ? (
            <div 
              className="w-full h-full [&>svg]:w-full [&>svg]:h-full" 
              dangerouslySetInnerHTML={{ __html: logo.svgCode }} 
            />
          ) : logo.imageUrl ? (
            <img 
              src={logo.imageUrl} 
              alt={logo.logoTitle} 
              referrerPolicy="no-referrer"
              className="max-w-[85%] max-h-[85%] rounded-xl object-contain shadow-2xl border border-slate-800/40 transform scale-100 transition-transform duration-300 hover:scale-105"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-slate-500 gap-2">
              <AlertCircle className="w-8 h-8 text-slate-600" />
              <p className="text-xs">Visual asset unavailable</p>
            </div>
          )}
        </div>
      </div>

      {/* Action Tray */}
      <div className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-5 flex flex-wrap gap-4 items-center justify-between select-none">
        <div>
          <h3 className="text-md font-sans font-bold text-slate-100">{logo.logoTitle}</h3>
          <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-2">
            <span>Palette:</span>
            <span className="flex items-center gap-1">
              {logo.primaryColors.map((col) => (
                <span key={col} className="w-2.5 h-2.5 rounded-full inline-block animate-pulse" style={{ backgroundColor: col }} />
              ))}
            </span>
            <span className="text-white/10">|</span>
            <span>Aesthetics: {logo.brandAesthetics.slice(0, 3).join(", ")}</span>
          </p>
        </div>

        <div className="flex gap-2">
          {logo.isVector && (
            <button
              id="btn-download-svg"
              onClick={downloadSVG}
              className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-sans text-xs px-4 py-2.5 rounded-full flex items-center gap-1.5 font-bold shadow-lg shadow-indigo-500/20 active:scale-95 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              Export SVG File
            </button>
          )}

          <button
            id="btn-copy-code"
            onClick={copyToClipboard}
            className="bg-black hover:bg-neutral-900 text-slate-200 font-sans text-xs px-4 py-2.5 border border-white/10 rounded-full flex items-center gap-1.5 font-semibold active:scale-95 transition-all"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400 animate-pulse" /> : <Clipboard className="w-3.5 h-3.5 text-slate-400" />}
            {copied ? "Copied" : logo.isVector ? "Copy SVG Source" : "Copy Link"}
          </button>

          <button
            id="btn-toggle-code-view"
            onClick={() => setShowCode(!showCode)}
            className="bg-black hover:bg-neutral-900 text-indigo-400 font-sans text-xs px-4 py-2.5 border border-white/10 rounded-full flex items-center gap-1.5 font-semibold active:scale-95 transition-all"
          >
            <Code className="w-3.5 h-3.5" />
            {showCode ? "Hide Markup" : "Inspect Markup"}
          </button>
        </div>
      </div>

      {/* Code Inspector Block */}
      {showCode && (
        <div id="code-inspector-container" className="bg-black border border-white/10 rounded-2xl p-5 space-y-3">
          <div className="flex justify-between items-center border-b border-white/10 pb-2.5">
            <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 font-bold">MARKUP & ANIMATION CODE INSIGHTS</span>
            <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-full font-bold">
              {logo.isVector ? "XML Code" : "Base64 URL"}
            </span>
          </div>
          <pre className="text-[10.5px] font-mono text-slate-400 overflow-x-auto p-4 max-h-48 bg-black hover:bg-neutral-950/40 rounded-xl leading-relaxed border border-white/5 scrollbar-thin selection:bg-indigo-500/30 selection:text-white">
            {logo.isVector ? logo.svgCode : logo.imageUrl?.substring(0, 1000) + "..."}
          </pre>
        </div>
      )}

      {/* Rationale & Design description text */}
      <div id="design-rationale-card" className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-6 space-y-3 leading-relaxed">
        <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold block">CREATIVE IDENTITY RATIONALE</h4>
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line select-text">
          {logo.conceptDescription}
        </p>
      </div>
    </div>
  );
}
