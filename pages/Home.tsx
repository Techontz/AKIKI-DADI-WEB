import { useEffect } from 'react';
import { getSongs, getShows } from '../lib/firestore';
import { Song, Show } from '../types';
import React, { useState } from 'react';
import Hero from '../components/Hero';
import ArtistStats from '../components/ArtistStats';
import { ARTIST_STATS } from '../lib/data';
import SongCard from '../components/SongCard';
import ShowTable from '../components/ShowTable';
import ResponsiveContainer from '../components/ResponsiveContainer';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ArrowUpRight, Loader2 } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [navPath, setNavPath] = useState<string | null>(null);
  const [songs, setSongs] = useState<Song[]>([]);
  const [shows, setShows] = useState<Show[]>([]);  
  
  useEffect(() => {
    getSongs().then(setSongs);
    getShows().then(setShows);
  }, []);
  
  const handleNavigate = (path: string) => {
    setNavPath(path);
    setTimeout(() => {
      navigate(path);
      setNavPath(null);
    }, 500);
  };

  return (
    <div className="bg-secondary overflow-hidden">
      <Hero />
      
      <div className="relative">
        <div className="absolute top-0 inset-x-0 h-20 sm:h-40 bg-gradient-to-b from-black to-transparent z-10"></div>
        <ArtistStats stats={ARTIST_STATS} />
      </div>
      
      {/* Latest Music Preview */}
      <section className="py-16 sm:py-32 relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[80px] sm:blur-[120px] rounded-full pointer-events-none"></div>
        <ResponsiveContainer>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-20 gap-6 sm:gap-8 animate-reveal-up">
            <div className="max-w-2xl text-center md:text-left">
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-black font-serif italic mb-4 sm:mb-6 leading-[1] sm:leading-[0.9]">CULTURAL <br className="hidden sm:block" /> <span className="text-primary">DISCOGRAPHY</span></h2>
              <p className="text-gray-500 text-base sm:text-lg leading-relaxed">Stream the freshest sounds from Akiki Dadi. Each track is a curated piece of East African excellence designed for global ears.</p>
            </div>
            <button 
              onClick={() => handleNavigate('/music')}
              className="btn-feedback inline-flex items-center text-primary font-black uppercase tracking-[0.2em] text-[10px] sm:text-xs hover:text-white transition-all group border-b border-primary/20 pb-2 hover:border-white disabled:opacity-50 mx-auto md:mx-0"
              disabled={!!navPath}
            >
              {navPath === '/music' ? <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 animate-spin mr-2" /> : null}
              Explore All Tracks <ArrowUpRight className="ml-2 w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {songs.slice(0, 4).map((song, i) => (
              <div key={song.id} className={`animate-reveal-up opacity-0 stagger-${(i % 3) + 1}`}>
                <SongCard song={song} />
              </div>
            ))}
          </div>
        </ResponsiveContainer>
      </section>

      {/* Tour Preview */}
      <section className="py-16 sm:py-32 bg-accent/20 relative">
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-primary/5 blur-[60px] sm:blur-[100px] rounded-full pointer-events-none"></div>
        <ResponsiveContainer>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-20 gap-6 sm:gap-8 animate-reveal-up">
            <div className="text-center md:text-left">
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-black font-serif italic mb-4 sm:mb-6 leading-[1] sm:leading-[0.9]">GLOBAL <br className="hidden sm:block" /> <span className="text-primary">ENCOUNTERS</span></h2>
              <p className="text-gray-500 text-base sm:text-lg">Witness the raw energy. Catch Akiki Dadi live in your city.</p>
            </div>
            <button 
              onClick={() => handleNavigate('/shows')}
              disabled={!!navPath}
              className="btn-feedback bg-white/5 border border-white/10 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-black uppercase tracking-[0.2em] text-[10px] sm:text-xs hover:bg-white/10 hover:border-white/20 transition-all flex items-center disabled:opacity-50 mx-auto md:mx-0"
            >
              {navPath === '/shows' ? <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 animate-spin mr-2" /> : null}
              Full Schedule <ChevronRight className="ml-2 w-3 h-3 sm:w-4 sm:h-4" />
            </button>
          </div>
          <div className="animate-reveal-up stagger-1">
            <ShowTable shows={shows.slice(0, 4)} />
          </div>
        </ResponsiveContainer>
      </section>

      {/* High-Impact CTA Section */}
      <section className="py-24 sm:py-40 relative group cursor-pointer" onClick={() => handleNavigate('/booking')}>
        <div className="absolute inset-0 bg-primary transition-colors duration-1000 group-hover:bg-yellow-500"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20"></div>
        
        {/* Animated Background Text */}
        <div className="absolute inset-0 overflow-hidden flex items-center opacity-10 select-none pointer-events-none">
          <div className="whitespace-nowrap text-[30vw] sm:text-[20vw] font-black italic uppercase tracking-tighter animate-float">
            BOOK AKIKI DADI • BOOK AKIKI DADI • BOOK AKIKI DADI
          </div>
        </div>

        <ResponsiveContainer className="relative z-10 px-6">
          <div className="text-center">
            <h2 className="text-5xl sm:text-7xl md:text-[8rem] lg:text-[10rem] font-black text-black font-serif italic leading-[0.9] sm:leading-[0.8] mb-8 sm:mb-12 tracking-tighter transition-transform duration-700 group-hover:scale-95">
              THE VIBE <br /> IS CALLING.
            </h2>
            <div className="inline-block bg-black text-white px-10 sm:px-16 py-4 sm:py-6 rounded-full font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] hover:scale-110 active:scale-90 transition-all shadow-2xl relative text-sm sm:text-base">
              {navPath === '/booking' ? <Loader2 className="w-5 h-5 sm:w-6 sm:h-6 animate-spin mx-auto" /> : "Request Booking"}
            </div>
          </div>
        </ResponsiveContainer>
      </section>
    </div>
  );
};

export default Home;
