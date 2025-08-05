import React from 'react';

interface CompanyLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  variant?: 'primary' | 'crop' | 'harvest' | 'soil';
  className?: string;
}

const CompanyLogo: React.FC<CompanyLogoProps> = ({
  size = 'md',
  showText = true,
  variant = 'primary',
  className = ''
}) => {
  const getSizeClasses = (size: string) => {
    switch(size) {
      case 'sm':
        return {
          container: 'w-8 h-8',
          icon: 'w-4 h-4',
          text: 'text-sm',
          subtitle: 'text-xs'
        };
      case 'md':
        return {
          container: 'w-12 h-12',
          icon: 'w-6 h-6',
          text: 'text-lg',
          subtitle: 'text-xs'
        };
      case 'lg':
        return {
          container: 'w-16 h-16',
          icon: 'w-8 h-8',
          text: 'text-xl',
          subtitle: 'text-sm'
        };
      case 'xl':
        return {
          container: 'w-20 h-20',
          icon: 'w-10 h-10',
          text: 'text-2xl',
          subtitle: 'text-base'
        };
      default:
        return {
          container: 'w-12 h-12',
          icon: 'w-6 h-6',
          text: 'text-lg',
          subtitle: 'text-xs'
        };
    }
  };

  const getVariantClasses = (variant: string) => {
    switch(variant) {
      case 'primary':
        return {
          bg: 'from-primary-500 to-primary-600',
          text: 'text-primary-800',
          subtitle: 'text-primary-600'
        };
      case 'crop':
        return {
          bg: 'from-agriculture-crop-500 to-agriculture-crop-600',
          text: 'text-agriculture-crop-800',
          subtitle: 'text-agriculture-crop-600'
        };
      case 'harvest':
        return {
          bg: 'from-agriculture-harvest-500 to-agriculture-harvest-600',
          text: 'text-agriculture-harvest-800',
          subtitle: 'text-agriculture-harvest-600'
        };
      case 'soil':
        return {
          bg: 'from-agriculture-soil-500 to-agriculture-soil-600',
          text: 'text-agriculture-soil-800',
          subtitle: 'text-agriculture-soil-600'
        };
      default:
        return {
          bg: 'from-primary-500 to-primary-600',
          text: 'text-primary-800',
          subtitle: 'text-primary-600'
        };
    }
  };

  const sizeClasses = getSizeClasses(size);
  const variantClasses = getVariantClasses(variant);

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Logo Icon */}
      <div className={`${sizeClasses.container} bg-gradient-to-br ${variantClasses.bg} rounded-full flex items-center justify-center shadow-lg`}>
        <svg className={`${sizeClasses.icon} text-white`} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2M12 21C7.03 21 3 16.97 3 12S7.03 3 12 3 21 7.03 21 12 16.97 21 12 21M12 19C15.86 19 19 15.86 19 12S15.86 5 12 5 5 8.14 5 12 8.14 19 12 19Z"/>
        </svg>
      </div>

      {/* Company Name */}
      {showText && (
        <div>
          <h1 className={`${sizeClasses.text} font-display font-bold ${variantClasses.text} tracking-wide`}>
            SRI LAKSHMI ENTERPRISES
          </h1>
          <p className={`${sizeClasses.subtitle} ${variantClasses.subtitle} font-semibold tracking-wider`}>
            AGRICULTURAL SUPPLIES
          </p>
        </div>
      )}
    </div>
  );
};

export default CompanyLogo;
