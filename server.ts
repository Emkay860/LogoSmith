import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Helper to lazily initialize Google GenAI with safety checks
function getAiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing. Please add it to your Vercel Project Settings (under Environment Variables) to enable the AI Logosmith Generator.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Endpoint: Generate Vector SVG Logo using gemini-3.5-flash (Standard/Free model)
app.post("/api/generate-logo", async (req, res) => {
  try {
    const { companyName, tagline, industry, values, styleTheme, colorPalette, additionalDetails } = req.body;

    if (!companyName) {
      return res.status(400).json({ error: "Company name is required." });
    }

    const valueTags = Array.isArray(values) ? values.join(", ") : values || "modern, elegant";
    
    const prompt = `
Generate a beautiful, modern, professional vector SVG company logo as an expert brand identity designer. 
Analyze the brand profile carefully to design a highly conceptual, stunning logo symbol and typography combo.

Brand Profile:
- Company Name: "${companyName}"
- Tagline (if provided): "${tagline || ""}"
- Industry: "${industry || "General / Technology"}"
- Brand Values/Vibe: ${valueTags}
- Stylistic Motif Theme: "${styleTheme || "Geometric & Minimalist"}" (incorporate this visual theme or metaphor)
- Color Scheme / Palette: "${colorPalette || "Teal & Sleek Blue Grid"}"

=== SVG Structure Guidelines (MANDATORY) ===
1. The logo MUST be a completely self-contained SVG using viewBox="0 0 500 500" and nested cleanly.
2. The outer background MUST be transparent (no outer rect with solid background, unless decorative nested panels are active).
3. The design MUST consist of:
   - Nested elements inside a <defs> block to define linear or radial gradients, filters, or glowing drop-shadows. You MUST use these beautiful gradients!
   - Logical visual elements structured inside standard <g> group tags with strictly specified IDs to allow the client frontend to target and animate individual segments:
     - <g id="vector-bg"> : Any orbital paths, subtle grid backgrounds, halo circles, or ambient glow vectors.
     - <g id="vector-glow"> : Backdrop drop-shadow effects or soft blurred design circles.
     - <g id="vector-icon"> : The centerpiece glyph, monogram, or symbolic mark. ALWAYS center this icon at/around x: 250, y: 200. Ensure paths are extremely sleek and clean.
     - <g id="vector-text"> : The typography of the company name. Center this at around x: 250, y: 380 using <text text-anchor="middle" font-family="'Inter', system-ui, sans-serif" font-weight="800" font-size="36" fill="...">.
     - <g id="vector-tagline"> : The tagline text. Center this at around x: 250, y: 420 using <text text-anchor="middle" font-family="'Inter', system-ui, sans-serif" font-weight="500" font-size="16" letter-spacing="4" fill="...">.
     - <g id="vector-accent"> : Any decorative sparkles, nodes, or dynamic small accents around the centerpiece.
4. Ensure all SVG elements use center-aligned math, appropriate 'transform-origin: center' attributes or coordinate grids so rotatable/scalable sections do not drift when spinning or transforming.
5. Code MUST be valid, well-formed, complete SVG, with no comments inside raw strings, and no invalid XML entities.
6. Additional context or details from user: "${additionalDetails || "None"}"

Response format: Return a structured JSON matching the database schema.
`;

    const response = await getAiClient().models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a master vector graphic artist, specializing in high-end responsive branding and modern vector logo SVGs with beautiful linear gradients and proper structural group identifiers (#vector-icon, #vector-bg, #vector-text, #vector-tagline, #vector-accent). Only return valid, compliant JSON.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            logoTitle: { 
              type: Type.STRING,
              description: "A short, elegant name for this specific logo design." 
            },
            conceptDescription: { 
              type: Type.STRING, 
              description: "A rich, professional design rationale explaining the brand symbols, color choices, and composition of the logo." 
            },
            svgCode: { 
              type: Type.STRING, 
              description: "Raw, valid XML SVG markup beginning with <svg viewBox=\"0 0 500 500\"> and ending with </svg>. Transparent background, styled elements, proper IDs." 
            },
            primaryColors: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of hex colors prominent in this logo's palette."
            },
            brandAesthetics: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Keywords describing the vibe (e.g. ['Geometric', 'Cyberpunk', 'Eco-Tech'])."
            }
          },
          required: ["logoTitle", "conceptDescription", "svgCode", "primaryColors", "brandAesthetics"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response received from logo generator.");
    }

    const data = JSON.parse(resultText);
    res.json(data);
  } catch (error: any) {
    console.error("Error generating vector logo:", error);
    res.status(500).json({ error: error.message || "Failed to generate vector logo." });
  }
});

// Endpoint: Generate Image/Raster Logo using Imagen
app.post("/api/generate-image-logo", async (req, res) => {
  try {
    const { companyName, tagline, industry, values, styleTheme, colorPalette, additionalDetails } = req.body;

    if (!companyName) {
      return res.status(400).json({ error: "Company name is required." });
    }

    const valueTags = Array.isArray(values) ? values.join(", ") : values || "modern, elegant";
    
    // Construct rich detailed image generation prompt
    const prompt = `A professional, state-of-the-art commercial logo for a company named "${companyName}". 
Industry: ${industry || "Technology"}. 
Brand identity vibe: ${valueTags}. 
Style motif: ${styleTheme || "Vector, 3D render, minimalist icon, centered, sharp paths"}.
Color scheme: ${colorPalette || "Vibrant high-contrast gradient, rich background"}. 
The logo image should be perfectly centered with elegant negative space around it, clean typography representing the name, cinematic studio lighting, high resolution, vector emblem look, ultra-premium design aesthetic. ${additionalDetails ? `Special detail: ${additionalDetails}` : ""}`;

    // Note: Imagen models require a paid API Key, handle potential errors cleanly
    const response = await getAiClient().models.generateImages({
      model: "imagen-4.0-generate-001",
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: "image/png",
        aspectRatio: "1:1",
      },
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
      throw new Error("No image generated.");
    }

    const base64EncodeString = response.generatedImages[0].image.imageBytes;
    const imageUrl = `data:image/png;base64,${base64EncodeString}`;

    res.json({
      logoTitle: `${companyName} Cinematic Logo`,
      conceptDescription: `An illustrative, detailed high-fidelity logo design inspired by ${styleTheme} features with a ${colorPalette} palette, highlighting ${companyName}'s core values using rich light gradients and 3D shadows.`,
      imageUrl,
      primaryColors: ["#4f46e5", "#06b6d4"],
      brandAesthetics: ["Illustrative", "Cinematic", "High Definition"]
    });
  } catch (error: any) {
    console.error("Error generating image logo:", error);
    res.status(500).json({ 
      error: error.message || "Failed to generate image logo.",
      isCredentialIssue: error.message?.includes("API key") || error.message?.includes("billing") || error.message?.includes("quota")
    });
  }
});

// Vite Development vs Production Client Handling
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}

export default app;
