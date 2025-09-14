import React from 'react';

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-wrap gap-3">
      {categories?.map((category) => {
        const IconComponent = category?.icon;
        const isSelected = selectedCategory === category?.id;
        
        return (
          <button
            key={category?.id}
            onClick={() => onCategoryChange?.(category?.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 ${
              isSelected
                ? 'bg-primary text-primary-foreground shadow-organic'
                : 'bg-surface text-muted-foreground hover:bg-muted hover:text-foreground border border-border'
            }`}
          >
            {IconComponent && (
              <IconComponent className={`h-4 w-4 ${
                isSelected ? 'text-primary-foreground' : 'text-muted-foreground'
              }`} />
            )}
            <span>{category?.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;