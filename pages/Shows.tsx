import React, { useEffect, useState } from 'react';
import ResponsiveContainer from '../components/ResponsiveContainer';
import ShowTable from '../components/ShowTable';
import { getShows } from '../lib/firestore';

const Shows: React.FC = () => {
  const [shows, setShows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadShows = async () => {
      const data = await getShows();
      setShows(data);
      setLoading(false);
    };

    loadShows();
  }, []);

  return (
    <div className="pt-32 pb-24">
      <ResponsiveContainer>
        <div className="mb-16">
          <h1 className="text-5xl md:text-7xl font-black font-serif italic mb-4 uppercase">
            TOUR DATES
          </h1>
          <div className="w-20 h-1.5 bg-primary mb-6"></div>
          <p className="text-xl text-gray-400 max-w-2xl font-light">
            Check out the global tour schedule. We are constantly adding new dates in Europe, Africa, and North America.
          </p>
        </div>

        <div className="space-y-12">
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.4em] text-primary mb-8 border-b border-white/10 pb-4">
              Schedule
            </h3>

            {loading ? (
              <p className="text-gray-500">Loading shows...</p>
            ) : (
              <ShowTable shows={shows} />
            )}
          </div>
        </div>
      </ResponsiveContainer>
    </div>
  );
};

export default Shows;
