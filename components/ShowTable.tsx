
import React from 'react';
import { Show, ShowStatus } from '../types';
import { MapPin, Calendar, ArrowRight, Ticket } from 'lucide-react';

interface Props {
  shows: Show[];
}

const ShowTable: React.FC<Props> = ({ shows }) => {
  return (
    <div className="w-full">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-hidden rounded-2xl border border-white/5 bg-accent/20">
        <table className="w-full text-left">
          <thead className="bg-black text-gray-500 uppercase text-xs tracking-widest font-bold">
            <tr>
              <th className="px-6 py-5">Date</th>
              <th className="px-6 py-5">Location</th>
              <th className="px-6 py-5">Venue</th>
              <th className="px-6 py-5">Status</th>
              <th className="px-6 py-5 text-right">Access</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {shows.map((show) => (
              <tr key={show.id} className="hover:bg-white/5 transition-colors group">
                <td className="px-6 py-6 font-mono text-gray-300">
                  {new Date(show.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                </td>
                <td className="px-6 py-6">
                  <div className="font-bold text-white group-hover:text-primary transition-colors">{show.city}</div>
                  <div className="text-sm text-gray-500">{show.country}</div>
                </td>
                <td className="px-6 py-6 text-gray-400 italic">
                  {show.venue}
                </td>
                <td className="px-6 py-6">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                    show.status === ShowStatus.UPCOMING 
                      ? 'bg-primary/10 text-primary border-primary/30' 
                      : 'bg-gray-800 text-gray-500 border border-gray-700'
                  }`}>
                    {show.status}
                  </span>
                </td>
                <td className="px-6 py-6 text-right">
                  {show.infoLink ? (
                    <a 
                      href={show.infoLink} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-primary text-black px-4 py-2 rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-white transition-all group/btn shadow-lg shadow-primary/10"
                    >
                      Tickets <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  ) : show.status === ShowStatus.UPCOMING ? (
                    <span className="text-primary/60 text-[10px] font-black uppercase tracking-widest animate-pulse">Coming Soon</span>
                  ) : (
                    <span className="text-gray-600 text-[10px] font-black uppercase tracking-widest">Completed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {shows.map((show) => (
          <div key={show.id} className="bg-accent/20 border border-white/5 p-6 rounded-2xl group active:border-primary/30 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="text-primary font-mono text-sm font-bold">
                {new Date(show.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${
                show.status === ShowStatus.UPCOMING 
                  ? 'bg-primary text-black' 
                  : 'bg-gray-800 text-gray-500'
              }`}>
                {show.status}
              </span>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span className="font-bold text-white group-hover:text-primary transition-colors">{show.city}, {show.country}</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400 italic text-sm">
                <Calendar className="w-4 h-4 text-gray-600" />
                <span>{show.venue}</span>
              </div>
            </div>

            {show.infoLink ? (
              <a 
                href={show.infoLink} 
                target="_blank"
                rel="noopener noreferrer"
                className="btn-feedback flex items-center justify-center space-x-2 w-full py-4 bg-primary text-black rounded-xl font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20"
              >
                <Ticket className="w-4 h-4" />
                <span>Get Tickets</span>
              </a>
            ) : show.status === ShowStatus.UPCOMING ? (
               <div className="w-full text-center py-4 bg-white/5 border border-white/10 rounded-xl font-black uppercase tracking-widest text-[10px] text-primary/40">
                  Release Date Pending
               </div>
            ) : (
               <div className="w-full text-center py-4 bg-gray-900/50 border border-white/5 rounded-xl font-black uppercase tracking-widest text-[10px] text-gray-600">
                  Show Concluded
               </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShowTable;
