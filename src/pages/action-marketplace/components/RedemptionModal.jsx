import React from 'react';
import { X, Leaf, Coins, Gift, AlertCircle } from 'lucide-react';

const RedemptionModal = ({ reward, userPoints, onConfirm, onClose }) => {
  const IconComponent = reward?.icon;
  const canAfford = userPoints >= reward?.pointsCost;
  const remainingPoints = userPoints - reward?.pointsCost;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-modal"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-surface rounded-2xl max-w-md w-full mx-4 shadow-organic-lg slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground font-heading">
            Confirm Redemption
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>
        
        {/* Content */}
        <div className="p-6">
          {/* Reward Preview */}
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden">
              <img 
                src={reward?.image} 
                alt={reward?.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-2">
                {IconComponent && (
                  <IconComponent className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <h3 className="font-semibold text-foreground font-heading">
                    {reward?.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {reward?.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Transaction Details */}
          <div className="bg-muted/30 rounded-lg p-4 mb-6">
            <h4 className="font-semibold text-foreground mb-3 font-heading">Transaction Details</h4>
            
            {/* Current Balance */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Coins className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">Current Balance</span>
              </div>
              <span className="font-semibold text-foreground font-data">
                {userPoints?.toLocaleString()} points
              </span>
            </div>
            
            {/* Cost */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Leaf className="h-4 w-4 text-success" />
                <span className="text-sm text-muted-foreground">Reward Cost</span>
              </div>
              <span className="font-semibold text-foreground font-data">
                -{reward?.pointsCost?.toLocaleString()} points
              </span>
            </div>
            
            {/* Divider */}
            <div className="border-t border-border my-2"></div>
            
            {/* Remaining Balance */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gift className="h-4 w-4 text-accent" />
                <span className="text-sm font-semibold text-foreground">New Balance</span>
              </div>
              <span className={`font-bold font-data ${
                canAfford ? 'text-success' : 'text-error'
              }`}>
                {canAfford ? remainingPoints?.toLocaleString() : userPoints?.toLocaleString()} points
              </span>
            </div>
          </div>
          
          {/* Warning for insufficient funds */}
          {!canAfford && (
            <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-warning mb-1">Insufficient Eco-Points</p>
                  <p className="text-sm text-warning/80">
                    You need {(reward?.pointsCost - userPoints)?.toLocaleString()} more points to redeem this reward.
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {/* Success message preview */}
          {canAfford && (
            <div className="bg-success/10 border border-success/20 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <Gift className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-success mb-1">Ready to Redeem!</p>
                  <p className="text-sm text-success/80">
                    Your reward will be processed immediately after confirmation.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Footer Actions */}
        <div className="flex gap-3 p-6 border-t border-border">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-6 rounded-lg font-semibold text-muted-foreground bg-muted hover:bg-muted/80 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm?.(reward)}
            disabled={!canAfford}
            className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
              canAfford
                ? 'bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95'
                : 'bg-muted text-muted-foreground cursor-not-allowed'
            }`}
          >
            {canAfford ? 'Confirm Redemption' : 'Insufficient Points'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RedemptionModal;