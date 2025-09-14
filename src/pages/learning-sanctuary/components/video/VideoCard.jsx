import React from 'react';
import { Play, Clock } from 'lucide-react';

const VideoCard = ({ video, onPlay }) => {
  if (!video) return null;

  const handlePlayClick = () => {
    onPlay?.(video);
  };

  return (
    <div className="group bg-card rounded-lg shadow-organic border border-border overflow-hidden hover:shadow-organic-md transition-all duration-300">
      {/* Thumbnail */}
      <div className="relative aspect-video bg-muted overflow-hidden">
        <img
          src={video?.thumbnail}
          alt={video?.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = '/assets/images/no_image.png';
          }}
        />
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handlePlayClick}
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full p-4 transform hover:scale-110 transition-all duration-200"
            aria-label="Play video"
          >
            <Play className="h-6 w-6 fill-current" />
          </button>
        </div>

        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
          <Clock className="h-3 w-3" />
          <span>{video?.duration}</span>
        </div>

        {/* Topic Badge */}
        <div className="absolute top-2 left-2 bg-primary/90 text-primary-foreground text-xs px-2 py-1 rounded font-medium">
          {video?.topic}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-foreground text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {video?.title}
        </h3>
        
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {video?.description}
        </p>

        <button
          onClick={handlePlayClick}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-2 px-4 rounded-md font-medium transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <Play className="h-4 w-4" />
          Watch Now
        </button>
      </div>
    </div>
  );
};

export default VideoCard;