import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const VideoModal = ({ video, onClose }) => {
  useEffect(() => {
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    
    // Handle escape key
    const handleEscape = (e) => {
      if (e?.key === 'Escape') {
        onClose?.();
      }
    };
    
    document.addEventListener('keydown', handleEscape);
    
    return () => {
      document.body.style.overflow = 'unset';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  if (!video) return null;

  const handleBackdropClick = (e) => {
    if (e?.target === e?.currentTarget) {
      onClose?.();
    }
  };

  const getEmbedUrl = () => {
    if (video?.platform === 'youtube') {
      return `https://www.youtube.com/embed/${video?.videoId}?autoplay=1&rel=0`;
    }
    if (video?.platform === 'vimeo') {
      return `https://player.vimeo.com/video/${video?.videoId}?autoplay=1`;
    }
    return '';
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-modal flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-card rounded-lg shadow-organic-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-foreground line-clamp-1">
              {video?.title}
            </h2>
            <p className="text-sm text-muted-foreground">
              {video?.topic} • {video?.duration}
            </p>
          </div>
          <button
            onClick={onClose}
            className="ml-4 p-2 hover:bg-muted rounded-md transition-colors"
            aria-label="Close video"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        {/* Video Player */}
        <div className="relative aspect-video bg-black">
          <iframe
            src={getEmbedUrl()}
            title={video?.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Description */}
        <div className="p-4">
          <p className="text-muted-foreground text-sm">
            {video?.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;