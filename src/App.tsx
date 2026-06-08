import React, { useState } from "react";
import { BrandProfile, LogoDesign, AnimationSettings } from "./types";
import BrandWizards from "./components/BrandWizards";
import AnimationStudio from "./components/AnimationStudio";
import LogoViewer from "./components/LogoViewer";
import LoadingSteps from "./components/LoadingSteps";
import { Sparkles, ArrowLeft, RotateCw, RefreshCw, Layers, ShieldCheck, AlertTriangle } from "lucide-react";

export default function App() {
  const [logo, setLogo] = useState<LogoDesign | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isImageMode, setIsImageMode] = useState(false);
  
  // Keep track of active profile in case we want quick adjustments
  const [brandProfile, setBrandProfile] = useState<BrandProfile | null>(null);

  // Default Animation Canvas configs
  const [animationSettings, setAnimationSettings] = useState<AnimationSettings>({
    presetName: "blueprint",
    speed: 1.0,
    glow: 15,
    backgroundStyle: "cosmic-radial",
    interactive: true,
  });

  const handleGenerateLogo = async (profile: BrandProfile, type: "vector" | "image") => {
    setIsLoading(true);
    setError(null);
    setBrandProfile(profile);
    setIsImageMode(type === "image");

    const endpoint = type === "vector" ? "/api/generate-logo" : "/api/generate-image-logo";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(profile),
      });

      let responseText = "";
      try {
        responseText = await response.text();
      } catch (err) {
        throw new Error("Could not read response from server.");
      }

      let data;
      try {
        data = JSON.parse(responseText);
      } catch (jsonErr) {
        if (!response.ok) {
          throw new Error(`Server returned error status ${response.status}: ${responseText.substring(0, 160) || response.statusText}`);
        } else {
          throw new Error(`Failed to parse server response as JSON. Content: ${responseText.substring(0, 160)}`);
        }
      }

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate brand logo asset.");
      }
      
      // Map response to our local state
      setLogo({
        logoTitle: data.logoTitle || "Apex Brand Logo",
        conceptDescription: data.conceptDescription || "A gorgeous custom AI branding layout.",
        svgCode: data.svgCode,
        imageUrl: data.imageUrl,
        primaryColors: data.primaryColors || ["#6366f1"],
        brandAesthetics: data.brandAesthetics || ["Modern"],
        isVector: type === "vector",
      });

      // Default the animations to complementary styles when a logo creates
      setAnimationSettings(prev => ({
        ...prev,
        presetName: type === "vector" ? "blueprint" : "glow"
      }));

    } catch (err: any) {
      console.error("Studio logo error:", err);
      setError(err.message || "An unexpected network error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditDetails = () => {
    // Clear the active logo and show the profile configuration screen
    setLogo(null);
    setError(null);
  };

  const handleRunVectorFallback = () => {
    if (brandProfile) {
      handleGenerateLogo(brandProfile, "vector");
    }
  };

  return (
    <div id="app-root-workspace" className="min-h-screen bg-[#0a0a0a] text-slate-100 flex flex-col font-sans antialiased selection:bg-indigo-600/40 relative">
      
      {/* Background Grid Decoration from the Elegant Dark design */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "40px 40px" }}></div>
      
      {/* Header Bar */}
      <header id="app-header" className="h-16 border-b border-white/10 bg-[#0f0f0f]/90 backdrop-blur-md sticky top-0 z-50 transition-colors">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-lg select-none shadow-lg shadow-indigo-500/20">L</div>
            <span className="font-sans font-medium text-lg tracking-tight text-white">Logosmith <span className="text-indigo-400 font-bold">AI</span></span>
          </div>

          <div className="flex items-center gap-3">
            {logo && (
              <button
                id="btn-nav-back-wizard"
                onClick={handleEditDetails}
                className="text-xs font-semibold text-slate-200 hover:text-white transition-all flex items-center gap-1.5 bg-white/5 hover:bg-white/10 px-4 py-2 border border-white/10 rounded-full"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Modify Profile
              </button>
            )}
            <span className="text-[10px] font-mono font-bold text-slate-500 tracking-wider">
              RENDER_4K_ENABLED
            </span>
          </div>
        </div>
      </header>

      {/* Main Container Area */}
      <main id="app-workspace-body" className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 z-10 relative">
        {isLoading ? (
          /* Loading Animation Transition Stage */
          <div className="py-12">
            <LoadingSteps 
              companyName={brandProfile?.companyName || "Your Company"} 
              isImageMode={isImageMode} 
            />
          </div>
        ) : error ? (
          /* Failure / Error Fallback stage with clear guidelines */
          <div id="error-fallback-stage" className="max-w-xl mx-auto py-12">
            <div className="bg-red-950/20 border border-red-500/40 rounded-2xl p-6 shadow-2xl space-y-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-sans font-bold text-red-200">Creative Engine Limitation</h3>
                  <p className="text-xs text-red-300/80 mt-1 leading-relaxed">
                    {error.includes("API key") 
                      ? "The model generated image request failed because the paid API key was not configured or has reached its quote ceiling in. this preview context."
                      : `A server-side communication failed: ${error}`}
                  </p>
                </div>
              </div>

              {isImageMode && brandProfile && (
                <div className="bg-slate-950/80 rounded-xl p-4 border border-slate-800 space-y-3">
                  <h4 className="text-xs font-mono font-bold text-indigo-300">HIGHLY RECOMMENDED ALTERNATIVE:</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Generate an interactive **Vector SVG Logo** instead! It runs on standard free-tier Gemini API parameters, supports draw-in wireframe sketches, rotations, pulses, and outputs clean physical vectors.
                  </p>
                  <button
                    id="btn-error-run-vector"
                    onClick={handleRunVectorFallback}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-sans font-semibold text-xs py-2 px-4 rounded-lg shadow transition-all flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Generate Vector SVG Logo Now (Instantly)
                  </button>
                </div>
              )}

              <div className="flex gap-2 pt-2 border-t border-slate-900/40">
                <button
                  id="btn-error-reconfigure"
                  onClick={handleEditDetails}
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-slate-300 font-sans text-xs py-2 rounded-lg border border-slate-800 transition-all text-center"
                >
                  Adjust Brand Profile
                </button>
              </div>
            </div>
          </div>
        ) : !logo ? (
          /* Step 1: Initial Brand Config Welcome Layout */
          <div id="welcome-brand-creator" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-4">
            
            {/* Informational Hero Pane */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-400/30 text-indigo-400 font-mono text-[10px] uppercase font-bold tracking-wider">
                <Sparkles className="w-3.5 h-3.5 animate-spin animate-duration-3000" />
                Next-Gen Generative Branding
              </div>

              <div className="space-y-3">
                <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-slate-100 leading-[1.1]">
                  Design and Animate <br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-400 animate-pulse">
                    Dynamic Branding
                  </span>
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed max-w-lg">
                  Translate brand values and styles into gorgeous mathematical vectors or illustrative logos. Animate individual groups with 60fps mechanical spins, blueprint lines, and ambient cursor tilt.
                </p>
              </div>

              {/* Core Features list */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-mono text-indigo-400 font-bold">01</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide">Structured Vector Coding</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                      AI outputs cleanly grouped paths (using #vector-icon, #vector-text, #vector-bg) designed specifically for custom browser animations.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-mono text-indigo-400 font-bold">02</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide">Interactive Physics Playgrounds</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                      Customise speeds, glow values, change scenery plates, and toggle interactive cursor tilts to adjust gravity vectors.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-mono text-indigo-400 font-bold">03</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide">Pristine Desktop Exporting</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                      Download valid SVGs with embedded CSS styles inside, allowing animations to run perfectly in browsers natively.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Input Column */}
            <div className="lg:col-span-7">
              <BrandWizards onGenerate={handleGenerateLogo} isLoading={isLoading} />
            </div>
          </div>
        ) : (
          /* Step 2: Active Brand Studio Workspace Layout */
          <div id="branding-workspace-canvas" className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-4">
            
            {/* Control Column */}
            <div className="lg:col-span-4 space-y-6">
              {/* Back CTA */}
              <div className="bg-slate-900/40 p-4 border border-slate-800 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Current Brand</span>
                  <div className="text-xs font-bold text-slate-300 truncate max-w-xs">{brandProfile?.companyName}</div>
                </div>
                <button
                  id="btn-workspace-adjust"
                  onClick={handleEditDetails}
                  className="bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[10.5px] px-2.5 py-1.5 rounded text-indigo-400 font-sans tracking-wide transition-all uppercase"
                >
                  Edit Profile
                </button>
              </div>

              {/* Animation customizers */}
              <AnimationStudio
                settings={animationSettings}
                onChange={setAnimationSettings}
                primaryColors={logo.primaryColors}
              />
            </div>

            {/* Stage Column */}
            <div className="lg:col-span-8">
              <LogoViewer
                logo={logo}
                settings={animationSettings}
                onRegenerate={handleEditDetails}
              />
            </div>
          </div>
        )}
      </main>

      {/* Elegant Dark Status Footer */}
      <footer id="app-footer" className="h-10 bg-[#0a0a0a] border-t border-white/5 flex items-center justify-between px-6 select-none z-10">
        <div className="flex gap-6">
          <span className="text-[10px] text-slate-600 font-mono tracking-wider">SVG_EXPORT_V4.2</span>
          <span className="text-[10px] text-slate-600 font-mono tracking-wider">RENDER_4K_ENABLED</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
          <span className="text-[10px] text-slate-500 uppercase font-mono tracking-tight font-bold">AI Engine Online</span>
        </div>
      </footer>
    </div>
  );
}
