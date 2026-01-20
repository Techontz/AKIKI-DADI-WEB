export const getYouTubeThumbnail = (url: string): string => {
    try {
      const videoId =
        url.split('v=')[1]?.split('&')[0] ||
        url.split('youtu.be/')[1]?.split('?')[0];
  
      return videoId
        ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
        : `https://picsum.photos/seed/${encodeURIComponent(url)}/800/450`;
    } catch {
      return `https://picsum.photos/seed/music/800/450`;
    }
  };
  