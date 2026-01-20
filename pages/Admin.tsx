import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../lib/firebase';
import React, { useState } from 'react';
import ResponsiveContainer from '../components/ResponsiveContainer';
import { useEffect } from 'react';
import {
  getSongs,
  getShows,
  getBookings,
  getArtistProfile,
  updateArtistProfile,
} from '../lib/firestore';

import { 
  Music, 
  Calendar, 
  Inbox, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Lock, 
  User, 
  Mail, 
  ChevronRight, 
  Save, 
  LogOut,
  Globe,
  Settings,
  Info,
  AlertCircle,
  X
} from 'lucide-react';

const Admin: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'songs' | 'shows' | 'bookings'>('info');
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [artist, setArtist] = useState<any>(null);
  const [songs, setSongs] = useState<any[]>([]);
  const [shows, setShows] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  
  useEffect(() => {
    if (!isLoggedIn) return;
  
    getSongs().then(setSongs);
    getShows().then(setShows);
    getBookings().then(setBookings);
    getArtistProfile().then(setProfile);
  
  }, [isLoggedIn]);
  
  // Simulated Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
  
    try {
      await signInWithEmailAndPassword(
        auth,
        loginForm.email,
        loginForm.password
      );
      setIsLoggedIn(true);
    } catch (error) {
      alert('Invalid admin credentials');
    } finally {
      setIsLoading(false);
    }
  };
  
  const confirmLogout = () => {
    setIsLoggedIn(false);
    setShowLogoutDialog(false);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex items-center justify-center bg-secondary relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
        
        <ResponsiveContainer className="relative z-10 w-full max-w-md">
          <div className="glass-card p-8 sm:p-12 rounded-[2.5rem] border-white/5 shadow-2xl animate-reveal-up">
            <div className="text-center mb-10">
              <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-primary/20">
                <Lock className="w-10 h-10 text-primary" />
              </div>
              <h1 className="text-3xl font-black italic font-serif tracking-tighter text-white">ADMIN ACCESS</h1>
              <p className="text-gray-500 text-sm mt-2">Sign in to manage the Akiki Dadi platform.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="group">
                <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-2 group-focus-within:text-primary transition-colors">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-primary transition-colors" />
                  <input
                    required
                    type="email"
                    className="w-full bg-black/40 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-primary/50 focus:bg-black transition-all"
                    placeholder="admin@akikidadi.com"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-2 group-focus-within:text-primary transition-colors">Security Code</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-primary transition-colors" />
                  <input
                    required
                    type="password"
                    className="w-full bg-black/40 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-primary/50 focus:bg-black transition-all"
                    placeholder="••••••••"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-feedback w-full bg-primary text-black py-5 rounded-2xl font-black uppercase tracking-[0.3em] flex items-center justify-center shadow-[0_15px_40px_rgba(245,158,11,0.2)] hover:shadow-primary/40 transition-all active:scale-95 disabled:opacity-50"
              >
                {isLoading ? (
                  <span className="flex items-center"><Plus className="w-5 h-5 animate-spin mr-2" /> Authenticating...</span>
                ) : (
                  <span className="flex items-center">Unlock Panel <ChevronRight className="ml-2 w-5 h-5" /></span>
                )}
              </button>
            </form>
            
            <div className="mt-8 text-center">
              <p className="text-[10px] text-gray-600 uppercase font-black tracking-widest">Digital Security by TechOn Co.</p>
            </div>
          </div>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-secondary relative">
      <ResponsiveContainer>
        {/* Header Area */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-8 animate-reveal-up">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="px-2 py-1 bg-primary text-black text-[9px] font-black rounded uppercase tracking-tighter">Verified Admin</div>
              <h1 className="text-4xl md:text-5xl font-black uppercase italic font-serif text-white leading-none">AKIKI CONTROL</h1>
            </div>
            <p className="text-gray-500 text-sm">Managing the global footprint of Akiki Dadi.</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 bg-accent/20 p-2 rounded-[2rem] border border-white/5 backdrop-blur-xl">
            {[
              { id: 'info', icon: Settings, label: 'Profile' },
              { id: 'songs', icon: Music, label: 'Music' },
              { id: 'shows', icon: Calendar, label: 'Tours' },
              { id: 'bookings', icon: Inbox, label: 'Bookings' }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-[1.5rem] text-[10px] sm:text-xs font-black uppercase tracking-widest transition-all ${activeTab === tab.id ? 'bg-primary text-black shadow-lg shadow-primary/20' : 'text-gray-400 hover:text-white'}`}
              >
                <tab.icon className="w-4 h-4" /> 
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
            <div className="w-[1px] h-6 bg-white/10 mx-2 hidden sm:block"></div>
            <button 
              onClick={() => setShowLogoutDialog(true)}
              className="p-3 text-gray-500 hover:text-red-500 transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="glass-card border-white/5 rounded-[2.5rem] overflow-hidden p-6 sm:p-10 lg:p-12 min-h-[600px] animate-reveal-up stagger-1">
          
          {/* General Info Tab */}
          {activeTab === 'info' && (
            <div className="animate-in fade-in duration-500">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <div>
                  <h3 className="text-2xl font-black italic font-serif uppercase text-white">Artist Profile</h3>
                  <p className="text-gray-500 text-sm">Update public information and global statistics.</p>
                </div>
                <button
                  onClick={async () => {
                    await updateArtistProfile(profile);
                    alert('Profile updated');
                  }}
                  className="btn-feedback bg-primary text-black px-8 py-3 rounded-full"
                >
                  <Save className="w-4 h-4 mr-2" /> Save Profile Changes
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-8">
                  <div className="group">
                    <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-3">Artist Bio (Global View)</label>
                    <textarea
                      value={profile?.bio || ''}
                      onChange={(e) =>
                        setProfile({ ...profile, bio: e.target.value })
                      }
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="group">
                      <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-3">Primary Genre</label>
                      <input type="text" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50" defaultValue="Global Bongo / Afro-Fusion" />
                    </div>
                    <div className="group">
                      <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-3">Current HQ</label>
                      <input type="text" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50" defaultValue="Berlin / Dar es Salaam" />
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                    <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-6 flex items-center gap-2">
                      <Globe className="w-4 h-4" /> Global Stats
                    </h4>

                    <div className="space-y-6">
                      {/* COUNTRIES */}
                      <div className="group">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-2">
                          Countries
                        </label>
                        <input
                          type="number"
                          value={profile?.countries ?? ''}
                          onChange={(e) =>
                            setProfile({
                              ...profile,
                              countries: Number(e.target.value),
                            })
                          }
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50"
                        />
                      </div>

                      {/* TOTAL SHOWS */}
                      <div className="group">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-2">
                          Total Shows
                        </label>
                        <input
                          type="number"
                          value={profile?.totalShows ?? ''}
                          onChange={(e) =>
                            setProfile({
                              ...profile,
                              totalShows: Number(e.target.value),
                            })
                          }
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50"
                        />
                      </div>

                      {/* YEARS ACTIVE */}
                      <div className="group">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-2">
                          Years Active
                        </label>
                        <input
                          type="number"
                          value={profile?.yearsActive ?? ''}
                          onChange={(e) =>
                            setProfile({
                              ...profile,
                              yearsActive: Number(e.target.value),
                            })
                          }
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Songs Tab */}
          {activeTab === 'songs' && (
            <div className="animate-in slide-in-from-right-4 duration-500">
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h3 className="text-2xl font-black italic font-serif uppercase text-white">Music Catalog</h3>
                  <p className="text-gray-500 text-sm">Managing {songs.length} tracks.</p>
                </div>
                <button className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-[0.2em] border border-white/10 transition-all">
                  <Plus className="w-4 h-4 text-primary" /> <span>Add Track</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {songs.map(song => (
                  <div key={song.id} className="flex items-center justify-between p-5 bg-black/40 border border-white/5 rounded-3xl hover:border-primary/30 transition-all group">
                    <div className="flex items-center space-x-5">
                      <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center text-primary group-hover:scale-105 transition-transform overflow-hidden relative">
                         <Music className="w-6 h-6 z-10" />
                         <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      </div>
                      <div>
                        <div className="font-black text-white group-hover:text-primary transition-colors">{song.title}</div>
                        <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Released: {song.releaseYear}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-all"><Edit className="w-4 h-4" /></button>
                      <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Shows Tab */}
          {activeTab === 'shows' && (
            <div className="animate-in slide-in-from-right-4 duration-500">
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h3 className="text-2xl font-black italic font-serif uppercase text-white">Global Tour</h3>
                  <p className="text-gray-500 text-sm">Scheduling upcoming encounters.</p>
                </div>
                <button className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-[0.2em] border border-white/10 transition-all">
                  <Plus className="w-4 h-4 text-primary" /> <span>Add Show</span>
                </button>
              </div>
              <div className="space-y-4">
              {shows.map(show => (
                  <div key={show.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-black/40 border border-white/5 rounded-3xl hover:border-primary/30 transition-all group gap-4">
                    <div className="flex items-center space-x-5">
                      <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center text-primary border border-white/5">
                        <Calendar className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-black text-white">{show.city}, {show.country}</div>
                        <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{show.venue} • {show.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${show.status === 'Upcoming' ? 'bg-primary/10 text-primary border-primary/30' : 'bg-gray-800/40 text-gray-500 border-gray-700'}`}>
                        {show.status}
                      </div>
                      <div className="flex ml-auto sm:ml-0">
                        <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-all"><Edit className="w-4 h-4" /></button>
                        <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bookings Tab */}
          {activeTab === 'bookings' && (
            <div className="animate-in slide-in-from-right-4 duration-500">
              <div className="mb-10">
                <h3 className="text-2xl font-black italic font-serif uppercase text-white">Booking Requests</h3>
                <p className="text-gray-500 text-sm">Reviewing global inquiries.</p>
              </div>
              <div className="space-y-6">
              {bookings.map(booking => (
                <div key={booking.id} className="p-8 bg-black/40 rounded-[2rem]">
                  <div className="text-2xl font-black">{booking.fullName}</div>
                  <div className="text-xs text-gray-400">{booking.email}</div>
                  <div className="mt-4 italic text-gray-300">
                    "{booking.message}"
                  </div>
                  <div className="mt-4 text-xs text-gray-500">
                    {booking.city}, {booking.country} • {booking.eventDate}
                  </div>
                </div>
              ))}
              </div>
            </div>
          )}
        </div>
        
        {/* Footer Area */}
        <div className="mt-12 flex flex-col sm:flex-row justify-between items-center gap-6">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                 <Lock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Session Security</div>
                <div className="text-xs font-bold text-white uppercase tracking-tighter">Advanced Encrypted Protocol</div>
              </div>
           </div>
           
           <div className="flex items-center gap-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-600">Infrastructure by</span>
              <a href="https://techon.co.tz" target="_blank" rel="noreferrer" className="flex items-center gap-2 group">
                 <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black text-white group-hover:text-primary group-hover:border-primary transition-all tracking-tighter">
                   TECHON CO.
                 </div>
              </a>
           </div>
        </div>
      </ResponsiveContainer>

      {/* Premium Logout Dialog */}
      {showLogoutDialog && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300">
           <div className="absolute inset-0 bg-primary/5 pointer-events-none"></div>
           <div className="glass-card w-full max-w-sm rounded-[2.5rem] border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.8)] overflow-hidden animate-reveal-up stagger-1">
              <div className="p-8 text-center relative">
                 <button 
                  onClick={() => setShowLogoutDialog(false)}
                  className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors"
                 >
                    <X className="w-5 h-5" />
                 </button>
                 
                 <div className="w-16 h-16 bg-red-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-red-500/20">
                    <AlertCircle className="w-8 h-8 text-red-500" />
                 </div>
                 
                 <h2 className="text-2xl font-black italic font-serif uppercase text-white mb-2 tracking-tighter">Terminate Session?</h2>
                 <p className="text-gray-400 text-sm leading-relaxed mb-8">
                    Are you sure you want to log out of the Akiki Dadi control panel? Any unsaved changes will be lost.
                 </p>
                 
                 <div className="flex flex-col gap-3">
                    <button 
                      onClick={confirmLogout}
                      className="btn-feedback bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-lg shadow-red-600/20"
                    >
                      Logout Securely
                    </button>
                    <button 
                      onClick={() => setShowLogoutDialog(false)}
                      className="btn-feedback bg-white/5 hover:bg-white/10 text-white py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-xs border border-white/10"
                    >
                      Cancel
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
