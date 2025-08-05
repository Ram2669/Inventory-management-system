import React from 'react';
import AgricultureCard from './AgricultureCard';

const CompanyProfile: React.FC = () => {
  return (
    <AgricultureCard className="mb-8" borderColor="primary">
      <div className="text-center">
        {/* Company Logo */}
        <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
          <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2M12 21C7.03 21 3 16.97 3 12S7.03 3 12 3 21 7.03 21 12 16.97 21 12 21M12 19C15.86 19 19 15.86 19 12S15.86 5 12 5 5 8.14 5 12 8.14 19 12 19Z"/>
          </svg>
        </div>

        {/* Company Name */}
        <h1 className="text-4xl font-display font-bold text-primary-800 mb-2 tracking-wide">
          SRI LAKSHMI ENTERPRISES
        </h1>
        
        {/* Tagline */}
        <p className="text-xl text-primary-600 font-semibold mb-4">
          Agricultural Supply Management
        </p>
        
        {/* Description */}
        <p className="text-agriculture-soil-600 text-lg max-w-2xl mx-auto mb-6">
          Your trusted partner in agricultural excellence. We provide premium quality fertilizers, 
          pesticides, and farming solutions to cultivate prosperity for farmers across the region.
        </p>

        {/* Key Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-agriculture-crop-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-8 h-8 text-agriculture-crop-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-agriculture-crop-800 mb-2">Quality Products</h3>
            <p className="text-sm text-agriculture-soil-600">Premium fertilizers, pesticides, and agricultural supplies</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-agriculture-harvest-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-8 h-8 text-agriculture-harvest-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-agriculture-harvest-800 mb-2">Expert Support</h3>
            <p className="text-sm text-agriculture-soil-600">Professional consultation and farmer support services</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-8 h-8 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-primary-800 mb-2">Trusted Quality</h3>
            <p className="text-sm text-agriculture-soil-600">Certified products with guaranteed quality assurance</p>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-8 pt-6 border-t border-primary-100">
          <div className="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-8 text-sm text-agriculture-soil-600">
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
              </svg>
              <span>+91 XXXXX XXXXX</span>
            </div>
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
              </svg>
              <span>info@srilakshmienterprises.com</span>
            </div>
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
              </svg>
              <span>Agricultural Supply District</span>
            </div>
          </div>
        </div>
      </div>
    </AgricultureCard>
  );
};

export default CompanyProfile;
