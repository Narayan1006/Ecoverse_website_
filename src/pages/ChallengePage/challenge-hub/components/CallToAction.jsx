import React from 'react';
import Icon from 'components/AppIcon';

const CallToAction = () => {
  return (
    <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20 p-6 text-center">
      <div className="flex items-center justify-center space-x-2 mb-2">
        <Icon name="Target" size={24} className="text-primary" />
        <Icon name="Award" size={24} className="text-secondary" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">
        Take action today—complete missions to earn points and badges!
      </h3>
      <p className="text-sm text-muted-foreground">
        Join our community of eco-warriors and make a real difference for the planet
      </p>
    </div>
  );
};

export default CallToAction;