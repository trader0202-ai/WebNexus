import { GoogleGenAI } from '@google/genai';
import fs from 'fs';
import path from 'path';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const prompts = [
  { name: 'lawyer.png', prompt: 'A highly professional, modern, and sleek dashboard interface for a law firm, showing cases and analytics, dark mode, clean UI, glowing accents, flat UI, dribbble style, high quality web design.' },
  { name: 'gym.png', prompt: 'A modern, energetic fitness and gym website dashboard, showing workout stats and member progress, dark mode with neon accents, clean UI, dribbble style, high quality web design.' },
  { name: 'clinic.png', prompt: 'A clean, professional health clinic patient management dashboard, showing appointments and health records, light mode with soft blue accents, modern UI, dribbble style, high quality web design.' },
  { name: 'corporate.png', prompt: 'A corporate business services analytics dashboard, showing revenue charts and team performance, modern, dark mode, sleek UI, dribbble style, high quality web design.' }
];

async function generate() {
  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  for (const p of prompts) {
    console.log(`Generating ${p.name}...`);
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: p.prompt,
        config: {
          imageConfig: { aspectRatio: "16:9" }
        }
      });
      
      const part = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);
      if (part && part.inlineData) {
        const buffer = Buffer.from(part.inlineData.data, 'base64');
        fs.writeFileSync(path.join(publicDir, p.name), buffer);
        console.log(`Saved ${p.name}`);
      } else {
        console.error(`No image data found for ${p.name}`);
      }
    } catch (e) {
      console.error(`Error generating ${p.name}:`, e);
    }
  }
}

generate();
