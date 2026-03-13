import { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

// Initialize the Gemini client
// @ts-ignore
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface GeneratedImageProps {
  prompt: string;
  alt: string;
  className?: string;
}

export function GeneratedImage({ prompt, alt, className }: GeneratedImageProps) {
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check cache first
    const cacheKey = `img_${prompt.substring(0, 50).replace(/[^a-zA-Z0-9]/g, '')}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        setImgSrc(cached);
        setLoading(false);
        return;
      }
    } catch (e) {
      // Ignore localStorage errors
    }

    async function generate() {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: prompt,
          config: {
            imageConfig: { aspectRatio: "16:9" }
          }
        });
        
        const part = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
        if (part && part.inlineData) {
          const base64 = `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
          setImgSrc(base64);
          
          // Try to cache it
          try {
            localStorage.setItem(cacheKey, base64);
          } catch (e) {
            console.warn("Could not cache image, localStorage might be full.");
          }
        }
      } catch (error) {
        console.error("Failed to generate image:", error);
      } finally {
        setLoading(false);
      }
    }

    generate();
  }, [prompt]);

  if (loading) {
    return (
      <div className={`flex flex-col items-center justify-center bg-white/5 animate-pulse ${className}`}>
        <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mb-2" />
        <span className="text-[10px] text-blue-400 font-medium uppercase tracking-wider">Gerando IA...</span>
      </div>
    );
  }

  if (!imgSrc) {
    return (
      <div className={`flex items-center justify-center bg-white/5 ${className}`}>
        <span className="text-xs text-gray-500">Erro ao carregar imagem</span>
      </div>
    );
  }

  return <img src={imgSrc} alt={alt} className={className} referrerPolicy="no-referrer" />;
}
