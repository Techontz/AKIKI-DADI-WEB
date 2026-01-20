
import React from 'react';
import { Youtube, Instagram, Twitter, Music2, Code, Zap } from 'lucide-react';
import ResponsiveContainer from './ResponsiveContainer';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/5 pt-12 pb-44 sm:py-24 mt-auto relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute -bottom-24 -left-24 w-64 sm:w-96 h-64 sm:h-96 bg-primary/5 rounded-full blur-[60px] sm:blur-[100px] pointer-events-none"></div>
      
      <ResponsiveContainer className="relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-16 items-start mb-16 sm:mb-24">
          <div className="md:col-span-1 text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-black italic font-serif tracking-tighter mb-4 sm:mb-6 text-white leading-none">AKIKI <br /> DADI</h2>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              The official platform for Tanzania's premier musical export. Redefining East African excellence for the 21st century.
            </p>
          </div>
          
          <div className="md:col-span-1 text-center md:text-left hidden sm:block">
            <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-6 sm:mb-8">Navigation</h4>
            <ul className="space-y-3 sm:space-y-4 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gray-400">
              <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#/music" className="hover:text-primary transition-colors">Discography</a></li>
              <li><a href="#/shows" className="hover:text-primary transition-colors">World Tour</a></li>
              <li><a href="#/booking" className="hover:text-primary transition-colors">Private Booking</a></li>
            </ul>
          </div>

          <div className="md:col-span-1 flex flex-col items-center md:items-start space-y-6 sm:space-y-8">
            <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.4em] text-primary">Social Channels</h4>
            <div className="flex justify-center md:justify-start space-x-3 sm:space-x-4">
              {[Youtube, Instagram, Twitter, Music2].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl sm:rounded-2xl bg-white/5 text-gray-400 hover:text-black hover:bg-primary transition-all duration-500 hover:-translate-y-1 border border-white/5"
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-1 text-center md:text-right">
            <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-6 sm:mb-8">Management</h4>
            <p className="text-white text-sm sm:text-base font-bold mb-1 sm:mb-2">management@akikidadi.com</p>
            <p className="text-gray-500 text-[10px] sm:text-xs">For all press and commercial inquiries.</p>
          </div>
        </div>

        <div className="pt-10 sm:pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-10">
          <div className="text-gray-600 text-[8px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.4em] font-black text-center md:text-left">
            &copy; {new Date().getFullYear()} Akiki Dadi Music • International Artist
          </div>
          
          {/* TechOn Software Co. Premium Branding Link */}
          <a 
            href="https://techon.co.tz" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="relative group cursor-pointer block"
          >
             <div className="absolute -inset-4 bg-primary/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div className="relative flex flex-col items-center md:items-end gap-2 sm:gap-3">
                <div className="flex items-center space-x-2 sm:space-x-3 text-gray-500 group-hover:text-primary transition-colors">
                   <Zap className="w-3 sm:w-3.5 h-3 sm:h-3.5 animate-pulse" />
                   <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.4em] sm:tracking-[0.5em]">Global Digital Standards</span>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all duration-300">
                    <Code className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover:text-primary transition-colors" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[8px] sm:text-[10px] text-gray-600 uppercase font-black tracking-widest">Crafted by</span>
                    <span className="text-xs sm:text-sm font-black text-white group-hover:text-primary transition-colors tracking-tighter">
                      TECHON SOFTWARE CO.
                    </span>
                  </div>
                </div>
             </div>
          </a>
        </div>
      </ResponsiveContainer>
    </footer>
  );
};

export default Footer;
