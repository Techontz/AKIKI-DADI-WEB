
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Play, Sparkles, Loader2, Music } from 'lucide-react';

const Hero: React.FC = () => {
  const navigate = useNavigate();
  const [isNavigating, setIsNavigating] = useState<string | null>(null);

  const handleNavigate = (path: string) => {
    setIsNavigating(path);
    // Satisfaction delay for visual feedback before navigation
    setTimeout(() => {
      navigate(path);
      setIsNavigating(null);
    }, 800);
  };

  return (
    <div className="relative h-[100svh] w-full flex items-center justify-center lg:justify-start overflow-hidden bg-black px-4 sm:px-6">
      {/* High-Impact Visual: Music Stage Background */}
      <div 
        className="absolute inset-0 z-0 scale-110 animate-pulse-slow transition-transform duration-[10s] hover:scale-100"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1514525253361-bee8a187499b?auto=format&fit=crop&q=80&w=2500')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>
        
        {/* Atmosphere particles */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
           <div className="absolute top-1/4 left-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-primary/20 rounded-full blur-[80px] sm:blur-[120px] animate-float"></div>
           <div className="absolute bottom-1/3 right-1/4 w-32 sm:w-72 h-32 sm:h-72 bg-blue-500/10 rounded-full blur-[60px] sm:blur-[100px]"></div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full text-center lg:text-left pt-12 sm:pt-0">
        <div className="max-w-4xl mx-auto lg:mx-0">
          <div className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full bg-primary/20 text-primary border border-primary/40 text-[9px] sm:text-[10px] font-black tracking-[0.3em] sm:tracking-[0.4em] uppercase mb-6 sm:mb-10 animate-reveal-up opacity-0 stagger-1 shadow-[0_0_30px_rgba(245,158,11,0.2)]">
            <Music className="w-3 sm:w-3.5 h-3 sm:h-3.5 animate-bounce" /> Global Artist & Performer
          </div>
          
          <h1 className="text-5xl sm:text-7xl md:text-9xl lg:text-[11rem] font-black italic font-serif leading-[0.85] sm:leading-[0.8] mb-6 sm:mb-10 animate-reveal-up opacity-0 stagger-2 tracking-tighter hover:text-primary transition-all duration-1000 cursor-default select-none group">
            AKIKI <br /> 
            <span className="text-outline text-transparent group-hover:text-white transition-all duration-1000">DADI</span>
          </h1>
          
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-300 mb-8 sm:mb-14 font-light tracking-wide max-w-2xl animate-reveal-up opacity-0 stagger-3 leading-relaxed mx-auto lg:mx-0 px-2 sm:px-0">
            Fusing Tanzanian heritage with the high-octane energy of global electronic and live music. The sound of the future is here.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center lg:justify-start animate-reveal-up opacity-0 stagger-3 delay-500 max-w-xs sm:max-w-none mx-auto lg:mx-0">
            <button 
              onClick={() => handleNavigate('/booking')}
              disabled={!!isNavigating}
              className="btn-feedback group relative bg-primary hover:bg-white text-black px-8 sm:px-12 py-4 sm:py-6 rounded-full font-black uppercase tracking-[0.15em] sm:tracking-[0.25em] flex items-center justify-center transition-all shadow-[0_10px_30px_rgba(245,158,11,0.3)] sm:shadow-[0_20px_50px_rgba(245,158,11,0.3)] hover:shadow-white/20 active:scale-95 disabled:opacity-50 text-sm sm:text-base"
            >
              {isNavigating === '/booking' ? (
                <div className="flex items-center">
                  <Loader2 className="w-5 h-5 animate-spin mr-2 sm:mr-3" /> <span className="text-[10px] sm:text-xs">Connecting...</span>
                </div>
              ) : (
                <span className="flex items-center">
                  Book Akiki <ChevronRight className="ml-1 sm:ml-2 w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </button>
            
            <button 
              onClick={() => handleNavigate('/music')}
              disabled={!!isNavigating}
              className="btn-feedback group bg-white/5 backdrop-blur-2xl hover:bg-white/10 text-white px-8 sm:px-12 py-4 sm:py-6 rounded-full font-black uppercase tracking-[0.15em] sm:tracking-[0.25em] border border-white/10 flex items-center justify-center transition-all hover:border-primary/50 active:scale-95 disabled:opacity-50 text-sm sm:text-base"
            >
              {isNavigating === '/music' ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <span className="flex items-center">
                  Listen Now <Play className="ml-2 sm:ml-3 w-4 sm:w-5 h-4 sm:h-5 fill-current text-primary group-hover:scale-125 transition-all" />
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 sm:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 sm:gap-4 animate-bounce">
        <div className="w-0.5 sm:w-1 h-10 sm:h-16 rounded-full bg-gradient-to-b from-primary via-primary/50 to-transparent shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
      </div>
    </div>
  );
};

export default Hero;
