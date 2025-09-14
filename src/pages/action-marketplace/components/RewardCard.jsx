import React from 'react';
import { Leaf } from 'lucide-react';

const RewardCard = ({ reward, userPoints, onRedeemClick }) => {
  const IconComponent = reward?.icon;
  const canAfford = userPoints >= reward?.pointsCost;
  const isInStock = reward?.inStock;
  const isRedeemable = canAfford && isInStock;

  return (
    <div className={`bg-surface rounded-xl overflow-hidden shadow-organic transition-all duration-300 hover:shadow-organic-lg ${
      isInStock ? 'hover:transform hover:-translate-y-1' : 'opacity-60'
    }`}>
      {/* Reward Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={reward?.image} 
          alt={reward?.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        {!isInStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-warning text-warning-foreground px-3 py-1 rounded-full text-sm font-semibold">
              Out of Stock
            </span>
          </div>
        )}
        <div className="absolute top-3 right-3 p-2 bg-surface/90 backdrop-blur-sm rounded-lg">
          {IconComponent && <IconComponent className="h-5 w-5 text-primary" />}
        </div>
      </div>
      
      {/* Card Content */}
      <div className="p-6">
        {/* Title and Description */}
        <h3 className="text-lg font-semibold text-foreground mb-2 font-heading line-clamp-1">
          {reward?.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 min-h-[40px]">
          {reward?.description}
        </p>
        
        {/* Points Cost */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Leaf className="h-4 w-4 text-success" />
            <span className="text-lg font-bold text-foreground font-data">
              {reward?.pointsCost?.toLocaleString()}
            </span>
            <span className="text-sm text-muted-foreground">points</span>
          </div>
          
          {/* Affordability indicator */}
          <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
            canAfford 
              ? 'bg-success/10 text-success' :'bg-warning/10 text-warning'
          }`}>
            {canAfford ? '✓ Can afford' : 'Need more points'}
          </div>
        </div>
        
        {/* Redeem Button */}
        <button
          onClick={() => onRedeemClick?.(reward)}
          disabled={!isRedeemable}
          className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
            isRedeemable
              ? 'bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95'
              : 'bg-muted text-muted-foreground cursor-not-allowed'
          }`}
        >
          {!isInStock ? 'Out of Stock' : canAfford ? 'Redeem Now' : 'Insufficient Points'}
        </button>
      </div>
    </div>
  );
};

export default RewardCard;