import React from 'react';

const CompanyFooter: React.FC = () => {
  return (
    <footer className="agriculture-card mt-8 p-6 border-t-2 border-primary-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-display font-bold text-primary-800 mb-3">
              SRI LAKSHMI ENTERPRISES
            </h3>
            <p className="text-agriculture-soil-600 text-sm mb-2">
              Your trusted partner in agricultural supplies
            </p>
            <p className="text-agriculture-soil-600 text-sm">
              Providing quality fertilizers, pesticides, and farming solutions since establishment.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-md font-semibold text-primary-700 mb-3">Contact Information</h4>
            <div className="space-y-2 text-sm text-agriculture-soil-600">
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-2 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                </svg>
                <span>Agricultural Supply District</span>
              </div>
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
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-md font-semibold text-primary-700 mb-3">Our Services</h4>
            <ul className="space-y-1 text-sm text-agriculture-soil-600">
              <li>• Premium Fertilizers</li>
              <li>• Quality Pesticides</li>
              <li>• Herbicides & Fungicides</li>
              <li>• Agricultural Consultation</li>
              <li>• Bulk Supply Solutions</li>
              <li>• Farmer Support Services</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-100 mt-6 pt-4 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-agriculture-soil-600">
            © 2024 Sri Lakshmi Enterprises. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 mt-2 md:mt-0">
            <span className="text-sm text-agriculture-soil-600">Powered by AgriTech Solutions</span>
            <div className="w-6 h-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2M12 21C7.03 21 3 16.97 3 12S7.03 3 12 3 21 7.03 21 12 16.97 21 12 21M12 19C15.86 19 19 15.86 19 12S15.86 5 12 5 5 8.14 5 12 8.14 19 12 19Z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default CompanyFooter;
