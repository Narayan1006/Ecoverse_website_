import React from 'react';
import { Gamepad2, ExternalLink, Award, User } from 'lucide-react';

const GameCard = ({ game }) => {
  if (!game) return null;

  const handlePlayGame = () => {
    if (game?.link) {
      window.open(game?.link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-organic border border-border p-6 hover:shadow-organic-md transition-all duration-300 group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 bg-secondary/10 rounded-lg">
          <Gamepad2 className="h-6 w-6 text-secondary" />
        </div>
        <div className="text-xs text-muted-foreground font-medium bg-muted px-2 py-1 rounded">
          {game?.platform}
        </div>
      </div>

      {/* Content */}
      <h3 className="font-semibold text-foreground text-lg mb-2 group-hover:text-secondary transition-colors">
        {game?.title}
      </h3>
      
      <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
        {game?.description}
      </p>

      {/* Game Info */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <User className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">Age Group:</span>
          <span className="text-foreground font-medium">{game?.ageGroup}</span>
        </div>

        {/* Skills */}
        <div className="flex items-start gap-2 text-sm">
          <Award className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
          <div>
            <span className="text-muted-foreground">Skills:</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {game?.skills?.map((skill, index) => (
                <span
                  key={index}
                  className="bg-secondary/10 text-secondary text-xs px-2 py-1 rounded font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <button
        onClick={handlePlayGame}
        className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground py-2 px-4 rounded-md font-medium transition-colors duration-200 flex items-center justify-center gap-2"
      >
        Play Now
        <ExternalLink className="h-4 w-4" />
      </button>
    </div>
  );
};

export default GameCard;