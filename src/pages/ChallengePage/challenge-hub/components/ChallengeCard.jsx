import React from 'react';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';
import Image from 'components/AppImage';

const ChallengeCard = ({ challenge, onJoinChallenge, isJoined }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return 'text-success bg-success/10';
      case 'medium': return 'text-warning bg-warning/10';
      case 'hard': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category?.toLowerCase()) {
      case 'clean-up': return 'Trash2';
      case 'planting': return 'Sprout';
      case 'energy-saving': return 'Lightbulb';
      default: return 'Leaf';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-organic hover-lift transition-organic group">
      <div className="relative overflow-hidden rounded-t-lg h-48">
        <Image
          src={challenge?.image}
          alt={challenge?.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-organic"
        />
        <div className="absolute top-3 left-3">
          <div className="flex items-center space-x-1 bg-card/90 backdrop-blur-sm rounded-full px-3 py-1">
            <Icon name={getCategoryIcon(challenge?.category)} size={16} className="text-primary" />
            <span className="text-xs font-medium text-foreground">{challenge?.category}</span>
          </div>
        </div>
        <div className="absolute top-3 right-3">
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(challenge?.difficulty)}`}>
            {challenge?.difficulty}
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-organic">
            {challenge?.title}
          </h3>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {challenge?.description}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="Leaf" size={16} className="text-primary" />
            <span className="text-sm font-semibold text-foreground">{challenge?.points} points</span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Icon name="Clock" size={14} />
            <span>{challenge?.duration}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Icon name="Users" size={14} />
            <span>{challenge?.participants} joined</span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Icon name="Calendar" size={14} />
            <span>Ends {challenge?.deadline}</span>
          </div>
        </div>
        
        <Button
          variant={isJoined ? "success" : "default"}
          fullWidth
          iconName={isJoined ? "Check" : "Plus"}
          iconPosition="left"
          onClick={() => onJoinChallenge(challenge?.id)}
          disabled={isJoined}
          className="transition-organic"
        >
          {isJoined ? "Joined" : "Join Challenge"}
        </Button>
      </div>
    </div>
  );
};

export default ChallengeCard;