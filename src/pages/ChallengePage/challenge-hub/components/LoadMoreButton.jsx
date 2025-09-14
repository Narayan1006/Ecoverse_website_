import React from 'react';
import Button from 'components/ui/Button';

const LoadMoreButton = ({ onLoadMore, hasMore, loading }) => {
  if (!hasMore) {
    return null;
  }

  return (
    <div className="text-center mt-8">
      <Button
        variant="outline"
        size="lg"
        iconName="ChevronDown"
        iconPosition="right"
        onClick={onLoadMore}
        loading={loading}
        className="px-8"
      >
        Load More Challenges
      </Button>
    </div>
  );
};

export default LoadMoreButton;