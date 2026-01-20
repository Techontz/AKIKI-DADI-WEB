
import React from 'react';
import { ArtistStats as StatsType } from '../types';
import ResponsiveContainer from './ResponsiveContainer';

interface Props {
  stats: StatsType;
}

const ArtistStats: React.FC<Props> = ({ stats }) => {
  return (
    <section className="py-24 bg-secondary">
      <ResponsiveContainer>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-8 border border-white/5 bg-accent/20 rounded-2xl">
            <div className="text-5xl font-black text-primary mb-2">{stats.countries}+</div>
            <div className="text-gray-400 uppercase tracking-widest text-sm font-semibold">Countries Performed</div>
          </div>
          <div className="p-8 border border-white/5 bg-accent/20 rounded-2xl">
            <div className="text-5xl font-black text-primary mb-2">{stats.totalShows}+</div>
            <div className="text-gray-400 uppercase tracking-widest text-sm font-semibold">Live Concerts</div>
          </div>
          <div className="p-8 border border-white/5 bg-accent/20 rounded-2xl">
            <div className="text-5xl font-black text-primary mb-2">{stats.yearsActive}</div>
            <div className="text-gray-400 uppercase tracking-widest text-sm font-semibold">Years Active</div>
          </div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};

export default ArtistStats;
