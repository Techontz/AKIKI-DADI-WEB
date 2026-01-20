
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Menu, 
  X, 
  Music, 
  Calendar, 
  Info, 
  Mail, 
  LayoutDashboard, 
  Home as HomeIcon,
  MoreHorizontal,
  Settings,
  User
} from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const location = useLocation();

  const primaryLinks = [
    { name: 'Home', path: '/', icon: <HomeIcon className="w-5 h-5" /> },
    { name: 'Music', path: '/music', icon: <Music className="w-5 h-5" /> },
    { name: 'Shows', path: '/shows', icon: <Calendar className="w-5 h-5" /> },
    { name: 'Booking', path: '/booking', icon: <Mail className="w-5 h-5" /> },
  ];

  const secondaryLinks = [
    { name: 'About Akiki', path: '/about', icon: <User className="w-4 h-4" /> },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Top Bar - Desktop Links & Mobile Branding */}
      <nav className="fixed w-full z-[60] bg-black/60 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <Link to="/" className="text-xl sm:text-2xl font-black tracking-tighter text-white font-serif italic flex items-center gap-2">
                <span className="text-primary">AKIKI</span> DADI
              </Link>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {primaryLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-2 text-[10px] font-black uppercase tracking-[0.3em] transition-all rounded-full ${
                    isActive(link.path) ? 'text-primary bg-primary/10' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="w-[1px] h-4 bg-white/10 mx-4"></div>
              <Link
                to="/about"
                className={`px-4 py-2 text-[10px] font-black uppercase tracking-[0.3em] transition-all rounded-full ${
                  isActive('/about') ? 'text-primary bg-primary/10' : 'text-gray-400 hover:text-white'
                }`}
              >
                About
              </Link>
              <Link
                to="/admin"
                className="ml-4 p-2 text-gray-500 hover:text-primary transition-colors"
                title="Management"
              >
                <Settings className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Header Right (Empty or Socials) */}
            <div className="md:hidden flex items-center">
               <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
               </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile/Tablet Floating Bottom Navigation */}
      <div className="md:hidden fixed bottom-6 left-0 right-0 z-[70] px-6 pointer-events-none">
        <div className="max-w-md mx-auto pointer-events-auto">
          <div className="glass-card rounded-[2rem] border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-2 flex items-center justify-between overflow-hidden relative">
            {primaryLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`flex flex-col items-center justify-center flex-1 py-3 transition-all relative ${
                  isActive(link.path) ? 'text-primary' : 'text-gray-500'
                }`}
              >
                {isActive(link.path) && (
                  <div className="absolute top-0 w-8 h-1 bg-primary rounded-full blur-[2px] animate-in fade-in zoom-in duration-300"></div>
                )}
                {link.icon}
                <span className="text-[8px] font-black uppercase tracking-widest mt-1">{link.name}</span>
              </Link>
            ))}
            
            {/* The "More" Trigger */}
            <button
              onClick={() => setIsMoreOpen(!isMoreOpen)}
              className={`flex flex-col items-center justify-center flex-1 py-3 transition-all ${
                isMoreOpen ? 'text-primary' : 'text-gray-500'
              }`}
            >
              <MoreHorizontal className="w-5 h-5" />
              <span className="text-[8px] font-black uppercase tracking-widest mt-1">More</span>
            </button>
          </div>
        </div>
      </div>

      {/* More Menu Overlay (Mobile) */}
      {isMoreOpen && (
        <div className="md:hidden fixed inset-0 z-[80] bg-black/90 backdrop-blur-2xl animate-in fade-in duration-300">
          <div className="absolute top-10 right-10">
             <button onClick={() => setIsMoreOpen(false)} className="p-4 text-white hover:bg-white/10 rounded-full transition-all">
                <X className="w-8 h-8" />
             </button>
          </div>
          
          <div className="h-full flex flex-col justify-center px-12">
            <div className="space-y-10">
              {secondaryLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMoreOpen(false)}
                  className="group flex items-center gap-6"
                >
                  <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center text-gray-400 group-hover:bg-primary group-hover:text-black transition-all">
                     {link.icon}
                  </div>
                  <div>
                    <div className="text-3xl font-black italic font-serif text-white group-hover:text-primary transition-colors uppercase tracking-tight">
                      {link.name}
                    </div>
                    <p className="text-gray-500 text-sm">Discover the story and legacy.</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Hidden Admin Entry - Hidden at the bottom */}
            <div className="absolute bottom-32 left-12 right-12 pt-10 border-t border-white/5">
               <Link
                to="/admin"
                onClick={() => setIsMoreOpen(false)}
                className="flex items-center gap-4 py-6 px-8 bg-white/5 rounded-[2rem] border border-white/5 hover:border-primary/30 transition-all group"
               >
                  <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-gray-500 group-hover:text-primary transition-colors">
                     <Settings className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 group-hover:text-white transition-colors">Management Portal</div>
                    <div className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">Authorized Personnel Only</div>
                  </div>
               </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
