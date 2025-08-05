import React from 'react';

interface AgricultureStatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  color?: 'primary' | 'crop' | 'harvest' | 'soil' | 'warning' | 'error';
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

const AgricultureStatCard: React.FC<AgricultureStatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  color = 'primary',
  trend
}) => {
  const getColorClasses = (color: string) => {
    switch(color) {
      case 'primary':
        return {
          border: 'border-primary-500',
          title: 'text-primary-600',
          value: 'text-primary-800',
          subtitle: 'text-primary-600',
          iconBg: 'bg-primary-100',
          iconColor: 'text-primary-600'
        };
      case 'crop':
        return {
          border: 'border-agriculture-crop-500',
          title: 'text-agriculture-crop-600',
          value: 'text-agriculture-crop-800',
          subtitle: 'text-agriculture-crop-600',
          iconBg: 'bg-agriculture-crop-100',
          iconColor: 'text-agriculture-crop-600'
        };
      case 'harvest':
        return {
          border: 'border-agriculture-harvest-500',
          title: 'text-agriculture-harvest-600',
          value: 'text-agriculture-harvest-800',
          subtitle: 'text-agriculture-harvest-600',
          iconBg: 'bg-agriculture-harvest-100',
          iconColor: 'text-agriculture-harvest-600'
        };
      case 'soil':
        return {
          border: 'border-agriculture-soil-500',
          title: 'text-agriculture-soil-600',
          value: 'text-agriculture-soil-800',
          subtitle: 'text-agriculture-soil-600',
          iconBg: 'bg-agriculture-soil-100',
          iconColor: 'text-agriculture-soil-600'
        };
      case 'warning':
        return {
          border: 'border-warning-500',
          title: 'text-warning-600',
          value: 'text-warning-800',
          subtitle: 'text-warning-600',
          iconBg: 'bg-warning-100',
          iconColor: 'text-warning-600'
        };
      case 'error':
        return {
          border: 'border-error-500',
          title: 'text-error-600',
          value: 'text-error-800',
          subtitle: 'text-error-600',
          iconBg: 'bg-error-100',
          iconColor: 'text-error-600'
        };
      default:
        return {
          border: 'border-primary-500',
          title: 'text-primary-600',
          value: 'text-primary-800',
          subtitle: 'text-primary-600',
          iconBg: 'bg-primary-100',
          iconColor: 'text-primary-600'
        };
    }
  };

  const colors = getColorClasses(color);

  return (
    <div className={`agriculture-card p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 ${colors.border} hover:transform hover:-translate-y-1`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h3 className={`text-sm font-semibold ${colors.title} uppercase tracking-wide`}>
            {title}
          </h3>
          <p className={`text-3xl font-bold ${colors.value} mt-2`}>
            {value}
          </p>
          {subtitle && (
            <p className={`text-xs ${colors.subtitle} mt-1`}>
              {subtitle}
            </p>
          )}
          {trend && (
            <div className="flex items-center mt-2">
              <svg 
                className={`w-4 h-4 mr-1 ${trend.isPositive ? 'text-success-500' : 'text-error-500'} ${trend.isPositive ? 'rotate-0' : 'rotate-180'}`} 
                fill="currentColor" 
                viewBox="0 0 20 20"
              >
                <path fillRule="evenodd" d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z" clipRule="evenodd"/>
              </svg>
              <span className={`text-sm font-medium ${trend.isPositive ? 'text-success-600' : 'text-error-600'}`}>
                {Math.abs(trend.value)}%
              </span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 ${colors.iconBg} rounded-full flex items-center justify-center ml-4`}>
          <div className={colors.iconColor}>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgricultureStatCard;
