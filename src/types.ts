export interface LogoDesign {
  logoTitle: string;
  conceptDescription: string;
  svgCode?: string;
  imageUrl?: string;
  primaryColors: string[];
  brandAesthetics: string[];
  isVector: boolean;
}

export type AnimationPreset = "blueprint" | "kinetic" | "glow" | "bounce" | "cyber" | "float";

export interface AnimationSettings {
  presetName: AnimationPreset;
  speed: number; // multiplier (e.g., 0.5, 1.0, 2.0)
  glow: number; // blur radius in pixels (0 to 40)
  backgroundStyle: "transparent" | "midnight" | "studio-light" | "grid" | "cosmic-radial";
  interactive: boolean;
}

export interface BrandProfile {
  companyName: string;
  tagline: string;
  industry: string;
  values: string[];
  styleTheme: string;
  colorPalette: string;
  additionalDetails: string;
}
