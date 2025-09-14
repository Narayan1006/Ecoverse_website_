import React from 'react';
import { Brain, Clock, Users, ExternalLink } from 'lucide-react';

const QuizCard = ({ quiz }) => {
  if (!quiz) return null;

  const handleTakeQuiz = () => {
    if (quiz?.link) {
      window.open(quiz?.link, '_blank', 'noopener,noreferrer');
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'beginner':
        return 'bg-success/10 text-success border-success/20';
      case 'intermediate':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'advanced':
        return 'bg-error/10 text-error border-error/20';
      default:
        return 'bg-accent/10 text-accent border-accent/20';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-organic border border-border p-6 hover:shadow-organic-md transition-all duration-300 group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 bg-accent/10 rounded-lg">
          <Brain className="h-6 w-6 text-accent" />
        </div>
        <div className={`px-2 py-1 rounded-md text-xs font-medium border ${getDifficultyColor(quiz?.difficulty)}`}>
          {quiz?.difficulty}
        </div>
      </div>

      {/* Content */}
      <h3 className="font-semibold text-foreground text-lg mb-2 group-hover:text-accent transition-colors">
        {quiz?.title}
      </h3>
      
      <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
        {quiz?.description}
      </p>

      {/* Stats */}
      <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <Users className="h-4 w-4" />
          <span>{quiz?.questions} questions</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="h-4 w-4" />
          <span>{quiz?.estimatedTime}</span>
        </div>
      </div>

      {/* CTA Button */}
      <button
        onClick={handleTakeQuiz}
        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-2 px-4 rounded-md font-medium transition-colors duration-200 flex items-center justify-center gap-2"
      >
        Start Quiz
        <ExternalLink className="h-4 w-4" />
      </button>
    </div>
  );
};

export default QuizCard;