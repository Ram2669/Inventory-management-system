import React from 'react';

interface AgricultureButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'crop' | 'harvest' | 'soil' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

const AgricultureButton: React.FC<AgricultureButtonProps> = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  className = ''
}) => {
  const getVariantClasses = (variant: string) => {
    switch(variant) {
      case 'primary':
        return 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white shadow-lg hover:shadow-xl';
      case 'secondary':
        return 'bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-800 shadow-md hover:shadow-lg border border-gray-300';
      case 'crop':
        return 'bg-gradient-to-r from-agriculture-crop-500 to-agriculture-crop-600 hover:from-agriculture-crop-600 hover:to-agriculture-crop-700 text-white shadow-lg hover:shadow-xl';
      case 'harvest':
        return 'bg-gradient-to-r from-agriculture-harvest-500 to-agriculture-harvest-600 hover:from-agriculture-harvest-600 hover:to-agriculture-harvest-700 text-white shadow-lg hover:shadow-xl';
      case 'soil':
        return 'bg-gradient-to-r from-agriculture-soil-500 to-agriculture-soil-600 hover:from-agriculture-soil-600 hover:to-agriculture-soil-700 text-white shadow-lg hover:shadow-xl';
      case 'warning':
        return 'bg-gradient-to-r from-warning-500 to-warning-600 hover:from-warning-600 hover:to-warning-700 text-white shadow-lg hover:shadow-xl';
      case 'error':
        return 'bg-gradient-to-r from-error-500 to-error-600 hover:from-error-600 hover:to-error-700 text-white shadow-lg hover:shadow-xl';
      default:
        return 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white shadow-lg hover:shadow-xl';
    }
  };

  const getSizeClasses = (size: string) => {
    switch(size) {
      case 'sm':
        return 'px-4 py-2 text-sm';
      case 'md':
        return 'px-6 py-3 text-base';
      case 'lg':
        return 'px-8 py-4 text-lg';
      default:
        return 'px-6 py-3 text-base';
    }
  };

  const variantClasses = getVariantClasses(variant);
  const sizeClasses = getSizeClasses(size);
  const disabledClasses = disabled || loading ? 'opacity-50 cursor-not-allowed transform-none' : 'hover:transform hover:-translate-y-0.5';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-opacity-50 ${variantClasses} ${sizeClasses} ${disabledClasses} ${className}`}
    >
      {loading ? (
        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
      ) : icon ? (
        <span className="mr-2">{icon}</span>
      ) : null}
      {children}
    </button>
  );
};

export default AgricultureButton;
