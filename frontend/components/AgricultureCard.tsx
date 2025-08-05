import React from 'react';

interface AgricultureCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  borderColor?: 'primary' | 'crop' | 'harvest' | 'soil' | 'warning' | 'error';
  padding?: 'sm' | 'md' | 'lg';
}

const AgricultureCard: React.FC<AgricultureCardProps> = ({
  children,
  className = '',
  hover = false,
  borderColor,
  padding = 'md'
}) => {
  const getBorderColorClass = (color?: string) => {
    if (!color) return '';
    
    switch(color) {
      case 'primary':
        return 'border-l-4 border-primary-500';
      case 'crop':
        return 'border-l-4 border-agriculture-crop-500';
      case 'harvest':
        return 'border-l-4 border-agriculture-harvest-500';
      case 'soil':
        return 'border-l-4 border-agriculture-soil-500';
      case 'warning':
        return 'border-l-4 border-warning-500';
      case 'error':
        return 'border-l-4 border-error-500';
      default:
        return '';
    }
  };

  const getPaddingClass = (size: string) => {
    switch(size) {
      case 'sm':
        return 'p-4';
      case 'md':
        return 'p-6';
      case 'lg':
        return 'p-8';
      default:
        return 'p-6';
    }
  };

  const hoverClass = hover ? 'hover:shadow-xl hover:transform hover:-translate-y-1' : '';
  const borderClass = getBorderColorClass(borderColor);
  const paddingClass = getPaddingClass(padding);

  return (
    <div className={`agriculture-card ${paddingClass} rounded-2xl shadow-lg ${hoverClass} ${borderClass} transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
};

export default AgricultureCard;
