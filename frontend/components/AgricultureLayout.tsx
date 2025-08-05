import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import CompanyLogo from './CompanyLogo';

interface AgricultureLayoutProps {
  children: React.ReactNode;
  title: string;
  description?: string;
  pageTitle: string;
  pageSubtitle?: string;
  pageIcon: React.ReactNode;
  headerActions?: React.ReactNode;
  showBackButton?: boolean;
  backButtonHref?: string;
  iconColor?: 'primary' | 'crop' | 'harvest' | 'soil';
}

const AgricultureLayout: React.FC<AgricultureLayoutProps> = ({
  children,
  title,
  description,
  pageTitle,
  pageSubtitle,
  pageIcon,
  headerActions,
  showBackButton = true,
  backButtonHref = '/dashboard',
  iconColor = 'primary'
}) => {
  const router = useRouter();

  const getIconColorClasses = (color: string) => {
    switch(color) {
      case 'primary':
        return 'from-primary-500 to-primary-600';
      case 'crop':
        return 'from-agriculture-crop-500 to-agriculture-crop-600';
      case 'harvest':
        return 'from-agriculture-harvest-500 to-agriculture-harvest-600';
      case 'soil':
        return 'from-agriculture-soil-500 to-agriculture-soil-600';
      default:
        return 'from-primary-500 to-primary-600';
    }
  };

  const getBorderColorClasses = (color: string) => {
    switch(color) {
      case 'primary':
        return 'border-primary-100';
      case 'crop':
        return 'border-agriculture-crop-100';
      case 'harvest':
        return 'border-agriculture-harvest-100';
      case 'soil':
        return 'border-agriculture-soil-100';
      default:
        return 'border-primary-100';
    }
  };

  const getTextColorClasses = (color: string) => {
    switch(color) {
      case 'primary':
        return 'text-primary-800';
      case 'crop':
        return 'text-agriculture-crop-800';
      case 'harvest':
        return 'text-agriculture-harvest-800';
      case 'soil':
        return 'text-agriculture-soil-800';
      default:
        return 'text-primary-800';
    }
  };

  return (
    <>
      <Head>
        <title>{title}</title>
        {description && <meta name="description" content={description} />}
      </Head>

      <div className="min-h-screen agriculture-gradient">
        {/* Header */}
        <header className={`agriculture-card shadow-lg border-b-2 ${getBorderColorClasses(iconColor)}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div className="flex items-center space-x-4">
                {showBackButton && (
                  <Link href={backButtonHref} className="text-agriculture-soil-600 hover:text-agriculture-soil-800 transition-colors mr-2">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                  </Link>
                )}
                
                <div className={`w-12 h-12 bg-gradient-to-br ${getIconColorClasses(iconColor)} rounded-full flex items-center justify-center shadow-lg`}>
                  {pageIcon}
                </div>
                
                <div>
                  <h1 className={`text-3xl font-display font-bold ${getTextColorClasses(iconColor)}`}>
                    {pageTitle}
                  </h1>
                  {pageSubtitle && (
                    <p className="text-agriculture-soil-600 font-medium">{pageSubtitle}</p>
                  )}
                </div>
              </div>

              {headerActions && (
                <div className="flex items-center space-x-4">
                  {headerActions}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </>
  );
};

export default AgricultureLayout;
