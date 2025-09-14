import React from 'react';
import Input from 'components/ui/Input';
import Icon from 'components/AppIcon';

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <Input
          type="search"
          placeholder="Search challenges by keyword..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e?.target?.value)}
          className="pl-12 pr-4 py-3 text-base"
        />
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
          <Icon name="Search" size={20} className="text-muted-foreground" />
        </div>
      </div>
    </div>
  );
};

export default SearchBar;