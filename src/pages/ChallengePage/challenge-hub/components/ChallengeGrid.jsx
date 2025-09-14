import React from 'react';
import ChallengeCard from './ChallengeCard';
import Icon from 'components/AppIcon';

const ChallengeGrid = ({ challenges, joinedChallenges, onJoinChallenge, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)]?.map((_, index) => (
          <div key={index} className="bg-card rounded-lg border border-border shadow-organic animate-pulse">
            <div className="h-48 bg-muted rounded-t-lg"></div>
            <div className="p-6 space-y-4">
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-3 bg-muted rounded w-full"></div>
              <div className="h-3 bg-muted rounded w-2/3"></div>
              <div className="h-10 bg-muted rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (challenges?.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
            <Icon name="Search" size={32} className="text-muted-foreground" />
          </div>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No challenges found</h3>
        <p className="text-muted-foreground mb-4">
          Try adjusting your filters or search terms to find more challenges
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {challenges?.map((challenge) => (
        <ChallengeCard
          key={challenge?.id}
          challenge={challenge}
          isJoined={joinedChallenges?.includes(challenge?.id)}
          onJoinChallenge={onJoinChallenge}
        />
      ))}
    </div>
  );
};

export default ChallengeGrid;