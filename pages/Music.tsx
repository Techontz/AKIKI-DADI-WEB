import React, { useEffect, useState } from 'react';
import ResponsiveContainer from '../components/ResponsiveContainer';
import SongCard from '../components/SongCard';
import { getSongs } from '../lib/firestore';
import { Song } from '../types';

const Music: React.FC = () => {

  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSongs()
      .then(setSongs)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-32 pb-24">
      <ResponsiveContainer>
        <div className="mb-16">
          <h1 className="text-5xl md:text-7xl font-black font-serif italic mb-4 uppercase">
            MUSIC
          </h1>
          <div className="w-20 h-1.5 bg-primary mb-6"></div>
          <p className="text-xl text-gray-400 max-w-2xl font-light">
            The complete discography of Akiki Dadi.
          </p>
        </div>

        {loading && <p className="text-gray-500">Loading songs...</p>}

        {!loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {songs.map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        )}
      </ResponsiveContainer>
    </div>
  );
};

export default Music;
