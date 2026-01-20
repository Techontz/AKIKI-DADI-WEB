
import React from 'react';
import { Song } from '../types';
import { getYouTubeThumbnail } from '../lib/utils';
import { Play, Music, ExternalLink } from 'lucide-react';

interface Props {
  song: Song;
}

const SongCard: React.FC<Props> = ({ song }) => {
  const thumbnail = song.thumbnailUrl || (song.youtubeUrl ? getYouTubeThumbnail(song.youtubeUrl) : `https://picsum.photos/seed/${song.id}/800/800`);

  return (
    <div className="group relative bg-accent/30 border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:border-primary/50 hover:-translate-y-2">
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={thumbnail} 
          alt={song.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-black">
            <Play fill="currentColor" className="w-8 h-8 ml-1" />
          </div>
        </div>
        <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded text-xs text-gray-300 font-mono">
          {song.releaseYear}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-4 line-clamp-1">{song.title}</h3>
        
        <div className="flex flex-wrap gap-2">
          {song.youtubeUrl && (
            <a 
              href={song.youtubeUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-red-600/10 text-red-500 border border-red-600/20 text-xs font-semibold hover:bg-red-600 hover:text-white transition-colors"
            >
              <Play className="w-3 h-3" />
              <span>YouTube</span>
            </a>
          )}
          {song.spotifyUrl && (
            <a 
              href={song.spotifyUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-green-600/10 text-green-500 border border-green-600/20 text-xs font-semibold hover:bg-green-600 hover:text-white transition-colors"
            >
              <Music className="w-3 h-3" />
              <span>Spotify</span>
            </a>
          )}
          {song.appleMusicUrl && (
            <a 
              href={song.appleMusicUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-purple-600/10 text-purple-500 border border-purple-600/20 text-xs font-semibold hover:bg-purple-600 hover:text-white transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
              <span>Apple</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default SongCard;
