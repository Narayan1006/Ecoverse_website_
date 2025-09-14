import React from 'react';
import { Download, FileText, Info } from 'lucide-react';

const WorksheetCard = ({ worksheet, onDownload }) => {
  if (!worksheet) return null;

  const handleDownload = () => {
    onDownload?.(worksheet);
  };

  const getTypeIcon = (type) => {
    return <FileText className="h-4 w-4 text-success" />;
  };

  const getSkillLevelColor = (skillLevel) => {
    switch (skillLevel?.toLowerCase()) {
      case 'beginner':
        return 'bg-success/10 text-success border-success/20';
      case 'intermediate':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'advanced':
        return 'bg-error/10 text-error border-error/20';
      default:
        return 'bg-primary/10 text-primary border-primary/20';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-organic border border-border p-6 hover:shadow-organic-md transition-all duration-300 group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 bg-success/10 rounded-lg">
          <Download className="h-6 w-6 text-success" />
        </div>
        <div className={`px-2 py-1 rounded-md text-xs font-medium border ${getSkillLevelColor(worksheet?.skillLevel)}`}>
          {worksheet?.skillLevel}
        </div>
      </div>

      {/* Content */}
      <h3 className="font-semibold text-foreground text-lg mb-2 group-hover:text-success transition-colors line-clamp-2">
        {worksheet?.title}
      </h3>
      
      <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
        {worksheet?.description}
      </p>

      {/* File Info */}
      <div className="space-y-2 mb-4 text-sm">
        <div className="flex items-center gap-2">
          {getTypeIcon(worksheet?.type)}
          <span className="text-muted-foreground">Type:</span>
          <span className="text-foreground font-medium">{worksheet?.type}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">Pages:</span>
          <span className="text-foreground font-medium">{worksheet?.pages}</span>
        </div>

        <div className="flex items-center gap-2">
          <Info className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">Size:</span>
          <span className="text-foreground font-medium">{worksheet?.downloadSize}</span>
        </div>
      </div>

      {/* CTA Button */}
      <button
        onClick={handleDownload}
        className="w-full bg-success hover:bg-success/90 text-success-foreground py-2 px-4 rounded-md font-medium transition-colors duration-200 flex items-center justify-center gap-2"
      >
        Download
        <Download className="h-4 w-4" />
      </button>
    </div>
  );
};

export default WorksheetCard;