import React, { useEffect, useState } from 'react';
import ResponsiveContainer from '../components/ResponsiveContainer';
import { getArtistProfile } from '../lib/firestore';

const About: React.FC = () => {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    getArtistProfile().then(setProfile);
  }, []);

  if (!profile) return null;

  return (
    <div className="pt-32 pb-24">
      <ResponsiveContainer>
        <h1 className="text-5xl md:text-7xl font-black italic mb-8 uppercase">
          THE STORY
        </h1>

        <p className="text-gray-300 text-lg leading-relaxed">
          {profile.bio}
        </p>

        <div className="mt-8 grid grid-cols-2 gap-8">
          <div>
            <h4 className="text-primary uppercase text-xs">Based In</h4>
            <p>{profile.hq}</p>
          </div>
          <div>
            <h4 className="text-primary uppercase text-xs">Genre</h4>
            <p>{profile.genre}</p>
          </div>
        </div>
      </ResponsiveContainer>
    </div>
  );
};

export default About;
