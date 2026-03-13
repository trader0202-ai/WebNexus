import { useRef, useEffect, useState, ReactNode } from 'react';

interface AutoCarouselProps {
  children: ReactNode;
  className?: string;
}

export function AutoCarousel({ children, className = '' }: AutoCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        
        // Se chegou no final, volta para o começo
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          // Rola dinamicamente a largura do primeiro card + gap
          const firstChild = scrollRef.current.children[0] as HTMLElement;
          const scrollAmount = firstChild ? firstChild.offsetWidth + 16 : 280;
          
          scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
      }
    }, 3000); // Passa a cada 3 segundos

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div 
      ref={scrollRef}
      className={`flex overflow-x-auto snap-x snap-mandatory hide-scrollbar ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => {
        // Pequeno atraso antes de voltar a rolar automaticamente após o toque
        setTimeout(() => setIsPaused(false), 2000);
      }}
    >
      {children}
    </div>
  );
}
