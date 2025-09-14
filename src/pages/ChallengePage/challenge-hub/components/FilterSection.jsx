import React from 'react';
import Select from 'components/ui/Select';

const FilterSection = ({ filters, onFilterChange, resultCount }) => {
  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'clean-up', label: 'Clean-Up' },
    { value: 'planting', label: 'Planting' },
    { value: 'energy-saving', label: 'Energy Saving' }
  ];

  const difficultyOptions = [
    { value: 'all', label: 'All Levels' },
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' }
  ];

  const pointsOptions = [
    { value: 'all', label: 'All Points' },
    { value: '0-100', label: '0-100 points' },
    { value: '101-300', label: '101-300 points' },
    { value: '301-500', label: '301-500 points' },
    { value: '500+', label: '500+ points' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-organic">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <Select
          label="Category"
          options={categoryOptions}
          value={filters?.category}
          onChange={(value) => onFilterChange('category', value)}
          placeholder="Select category"
        />
        
        <Select
          label="Difficulty"
          options={difficultyOptions}
          value={filters?.difficulty}
          onChange={(value) => onFilterChange('difficulty', value)}
          placeholder="Select difficulty"
        />
        
        <Select
          label="Points Range"
          options={pointsOptions}
          value={filters?.points}
          onChange={(value) => onFilterChange('points', value)}
          placeholder="Select points range"
        />
      </div>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Showing {resultCount} challenge{resultCount !== 1 ? 's' : ''}</span>
        <button 
          onClick={() => onFilterChange('reset')}
          className="text-primary hover:text-primary/80 font-medium transition-organic"
        >
          Clear all filters
        </button>
      </div>
    </div>
  );
};

export default FilterSection;