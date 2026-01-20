
import React, { useState } from 'react';
import { Send, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createBooking } from '../lib/firestore';

const BookingForm: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    country: '',
    city: '',
    eventType: 'Concert',
    eventDate: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
  
    try {
      const docRef = await createBooking(formData);
      console.log('Booking saved with ID:', docRef.id);
      setStatus('success');
      setFormData({
        fullName: '',
        email: '',
        country: '',
        city: '',
        eventType: 'Concert',
        eventDate: '',
        message: '',
      });
    } catch (error) {
      console.error('Booking failed:', error);
      alert('Booking failed. Check console.');
    }
    
  };
  
  if (status === 'success') {
    return (
      <div className="glass-card p-8 sm:p-12 md:p-20 rounded-[1.5rem] sm:rounded-[2.5rem] text-center animate-reveal-up relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-shimmer"></div>
        <div className="flex justify-center mb-6 sm:mb-8 relative">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150 animate-pulse"></div>
          <CheckCircle2 className="w-16 h-16 sm:w-24 sm:h-24 text-primary relative z-10 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
        </div>
        <h3 className="text-3xl sm:text-4xl font-black mb-3 sm:mb-4 italic font-serif uppercase">THANK YOU!</h3>
        <p className="text-gray-400 mb-8 sm:mb-10 max-w-sm mx-auto leading-relaxed text-sm sm:text-base">
          Your booking inquiry has been received. Our global management team will analyze the details and reach out within 24 hours.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <button 
            onClick={() => setStatus('idle')}
            className="btn-feedback bg-white/5 hover:bg-white/10 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold uppercase tracking-widest transition-all border border-white/10 text-xs sm:text-sm"
          >
            Send Another
          </button>
          <button 
            onClick={() => navigate('/')}
            className="btn-feedback bg-primary text-black px-8 sm:px-10 py-3 sm:py-4 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-[0_10px_30px_rgba(245,158,11,0.3)] flex items-center justify-center text-xs sm:text-sm"
          >
            Back Home <Sparkles className="ml-2 w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8 md:p-12 rounded-[1.5rem] sm:rounded-[2.5rem] animate-reveal-up border-white/5 hover:border-white/10 transition-colors duration-500">
      <div className="mb-8 sm:mb-10">
        <h3 className="text-xl sm:text-2xl font-black italic font-serif mb-2 flex items-center gap-2 sm:gap-3 uppercase">
          SECURE A DATE <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
        </h3>
        <p className="text-gray-500 text-[11px] sm:text-sm">Fill in the details for a professional quote and availability check.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8 mb-6 sm:mb-8">
        <div className="group">
          <label className="block text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-gray-500 mb-2 sm:mb-3 transition-colors group-focus-within:text-primary">Full Name</label>
          <input
            required
            type="text"
            className="w-full bg-black/40 border border-white/5 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 text-white focus:outline-none focus:border-primary/50 focus:bg-black transition-all duration-300 placeholder:text-gray-700 text-sm sm:text-base"
            placeholder="Artist or Promoter"
            value={formData.fullName}
            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
          />
        </div>
        <div className="group">
          <label className="block text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-gray-500 mb-2 sm:mb-3 transition-colors group-focus-within:text-primary">Email Address</label>
          <input
            required
            type="email"
            className="w-full bg-black/40 border border-white/5 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 text-white focus:outline-none focus:border-primary/50 focus:bg-black transition-all duration-300 placeholder:text-gray-700 text-sm sm:text-base"
            placeholder="contact@agency.com"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>
        <div className="group">
          <label className="block text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-gray-500 mb-2 sm:mb-3 transition-colors group-focus-within:text-primary">Country</label>
          <input
            required
            type="text"
            className="w-full bg-black/40 border border-white/5 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 text-white focus:outline-none focus:border-primary/50 focus:bg-black transition-all duration-300 placeholder:text-gray-700 text-sm sm:text-base"
            placeholder="e.g. Tanzania"
            value={formData.country}
            onChange={(e) => setFormData({...formData, country: e.target.value})}
          />
        </div>
        <div className="group">
          <label className="block text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-gray-500 mb-2 sm:mb-3 transition-colors group-focus-within:text-primary">Event Date</label>
          <input
            required
            type="date"
            className="w-full bg-black/40 border border-white/5 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 text-white focus:outline-none focus:border-primary/50 focus:bg-black transition-all duration-300 [color-scheme:dark] text-sm sm:text-base"
            value={formData.eventDate}
            onChange={(e) => setFormData({...formData, eventDate: e.target.value})}
          />
        </div>
      </div>

      <div className="mb-8 sm:mb-10 group">
        <label className="block text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-gray-500 mb-2 sm:mb-3 transition-colors group-focus-within:text-primary">Details</label>
        <textarea
          required
          rows={3}
          className="w-full bg-black/40 border border-white/5 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 text-white focus:outline-none focus:border-primary/50 focus:bg-black transition-all duration-300 resize-none placeholder:text-gray-700 text-sm sm:text-base"
          placeholder="Venue, requirements..."
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className={`btn-feedback group relative w-full bg-primary text-black py-4 sm:py-5 rounded-xl sm:rounded-2xl font-black uppercase tracking-[0.2em] sm:tracking-[0.4em] flex items-center justify-center transition-all overflow-hidden shadow-[0_10px_30px_rgba(245,158,11,0.2)] hover:shadow-primary/30 text-xs sm:text-sm ${status === 'loading' ? 'opacity-70 pointer-events-none' : ''}`}
      >
        <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 skew-x-12"></div>
        {status === 'loading' ? (
          <Loader2 className="w-5 h-5 sm:w-6 sm:h-6 animate-spin" />
        ) : (
          <span className="flex items-center">
            Send Inquiry <Send className="ml-2 sm:ml-3 w-3 sm:w-4 h-3 sm:h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        )}
      </button>
    </form>
  );
};

export default BookingForm;
