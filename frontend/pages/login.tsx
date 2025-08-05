import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import { apiClient } from '../utils/api';

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted with:', formData);
    setLoading(true);
    setError('');

    try {
      const result = await apiClient.login(formData);
      console.log('Login result:', result);

      if (result.success && result.data) {
        // Store token in localStorage
        localStorage.setItem('token', result.data.token);
        localStorage.setItem('user', JSON.stringify(result.data.user));

        console.log('Login successful, redirecting...');
        // Use Next.js router for navigation
        router.push('/dashboard');
      } else {
        setError(result.message || 'Login failed');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const demoCredentials = [
    {
      role: 'Business Administrator',
      email: 'admin@inventory.com',
      password: 'admin123',
      description: 'Full system access',
      icon: 'admin',
      color: 'primary'
    },
    {
      role: 'Inventory Manager',
      email: 'inventory@inventory.com',
      password: 'admin123',
      description: 'Stock management',
      icon: 'inventory',
      color: 'crop'
    },
    {
      role: 'Sales Representative',
      email: 'sales@inventory.com',
      password: 'admin123',
      description: 'Sales & transactions',
      icon: 'sales',
      color: 'harvest'
    }
  ];

  const fillDemoCredentials = async (email: string, password: string) => {
    console.log('Filling demo credentials:', email);
    setFormData({ email, password });

    // Auto-submit the form
    setLoading(true);
    setError('');

    try {
      const result = await apiClient.login({ email, password });
      console.log('Login result:', result);

      if (result.success && result.data) {
        localStorage.setItem('token', result.data.token);
        localStorage.setItem('user', JSON.stringify(result.data.user));
        console.log('Login successful, redirecting...');
        router.push('/dashboard');
      } else {
        setError(result.message || 'Login failed');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Login - SRI LAKSHMI ENTERPRISES</title>
        <meta name="description" content="Login to Sri Lakshmi Enterprises - Agricultural Supply Management System" />
      </Head>
      <div className="min-h-screen flex items-center justify-center agriculture-gradient relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 crop-pattern opacity-30"></div>
        <div className="absolute top-10 left-10 w-32 h-32 bg-agriculture-crop-200 rounded-full opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-agriculture-harvest-200 rounded-full opacity-20 animate-pulse-slow" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-agriculture-soil-200 rounded-full opacity-15 animate-pulse-slow" style={{animationDelay: '2s'}}></div>

        <div className="max-w-md w-full space-y-8 p-8 relative z-10">
          <div className="agriculture-card rounded-2xl shadow-2xl p-8 border-2 border-primary-100">
            <div className="text-center mb-8">
              {/* Agriculture-themed logo/icon */}
              <div className="mx-auto w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2M12 21C7.03 21 3 16.97 3 12S7.03 3 12 3 21 7.03 21 12 16.97 21 12 21M12 19C15.86 19 19 15.86 19 12S15.86 5 12 5 5 8.14 5 12 8.14 19 12 19Z"/>
                </svg>
              </div>
              <h2 className="text-4xl font-display font-bold text-primary-800 mb-2">
                Welcome Back
              </h2>
              <p className="text-xl text-primary-600 font-bold tracking-wide">
                SRI LAKSHMI ENTERPRISES
              </p>
              <p className="text-sm text-primary-500 font-medium mb-1">
                Agricultural Supply Management
              </p>
              <p className="mt-2 text-sm text-agriculture-soil-600">
                Cultivating prosperity through quality agricultural supplies
              </p>
            </div>

            {error && (
              <div className="mt-4 p-4 bg-error-50 border-l-4 border-error-500 text-error-700 rounded-r-lg shadow-sm">
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                  </svg>
                  {error}
                </div>
              </div>
            )}

            <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-semibold text-primary-700">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="block w-full px-4 py-3 pl-12 border-2 border-primary-200 rounded-xl shadow-sm placeholder-agriculture-soil-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white/80 backdrop-blur-sm text-primary-800 font-medium transition-all duration-200"
                    placeholder="Enter your email address"
                  />
                  <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                  </svg>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-semibold text-primary-700">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="block w-full px-4 py-3 pl-12 border-2 border-primary-200 rounded-xl shadow-sm placeholder-agriculture-soil-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white/80 backdrop-blur-sm text-primary-800 font-medium transition-all duration-200"
                    placeholder="Enter your password"
                  />
                  <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"/>
                  </svg>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="agriculture-button group relative w-full flex justify-center py-4 px-6 border border-transparent text-lg font-semibold rounded-xl text-white focus:outline-none focus:ring-4 focus:ring-primary-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none transition-all duration-300"
                >
                  <span className="absolute left-0 inset-y-0 flex items-center pl-4">
                    {loading ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    ) : (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                      </svg>
                    )}
                  </span>
                  {loading ? 'Signing in...' : 'Sign in to Sri Lakshmi Enterprises'}
                </button>
              </div>
            </form>

            <div className="mt-8 border-t-2 border-primary-100 pt-6">
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-primary-700 mb-2">Demo Access</h3>
                <p className="text-sm text-agriculture-soil-600">Try different user roles at Sri Lakshmi Enterprises</p>
              </div>

              <div className="space-y-3">
                {demoCredentials.map((cred, index) => {
                  const getColorClasses = (color: string) => {
                    switch(color) {
                      case 'primary':
                        return {
                          bg: 'bg-gradient-to-r from-primary-50 to-primary-100 hover:from-primary-100 hover:to-primary-200',
                          border: 'border-primary-200 hover:border-primary-300',
                          iconBg: 'bg-primary-500 group-hover:bg-primary-600',
                          text: 'text-primary-800',
                          subtext: 'text-primary-600'
                        };
                      case 'crop':
                        return {
                          bg: 'bg-gradient-to-r from-agriculture-crop-50 to-agriculture-crop-100 hover:from-agriculture-crop-100 hover:to-agriculture-crop-200',
                          border: 'border-agriculture-crop-200 hover:border-agriculture-crop-300',
                          iconBg: 'bg-agriculture-crop-500 group-hover:bg-agriculture-crop-600',
                          text: 'text-agriculture-crop-800',
                          subtext: 'text-agriculture-crop-600'
                        };
                      case 'harvest':
                        return {
                          bg: 'bg-gradient-to-r from-agriculture-harvest-50 to-agriculture-harvest-100 hover:from-agriculture-harvest-100 hover:to-agriculture-harvest-200',
                          border: 'border-agriculture-harvest-200 hover:border-agriculture-harvest-300',
                          iconBg: 'bg-agriculture-harvest-500 group-hover:bg-agriculture-harvest-600',
                          text: 'text-agriculture-harvest-800',
                          subtext: 'text-agriculture-harvest-600'
                        };
                      default:
                        return {
                          bg: 'bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200',
                          border: 'border-gray-200 hover:border-gray-300',
                          iconBg: 'bg-gray-500 group-hover:bg-gray-600',
                          text: 'text-gray-800',
                          subtext: 'text-gray-600'
                        };
                    }
                  };

                  const getIcon = (iconType: string) => {
                    switch(iconType) {
                      case 'admin':
                        return (
                          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd"/>
                          </svg>
                        );
                      case 'inventory':
                        return (
                          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
                          </svg>
                        );
                      case 'sales':
                        return (
                          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
                          </svg>
                        );
                      default:
                        return null;
                    }
                  };

                  const colors = getColorClasses(cred.color);

                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => fillDemoCredentials(cred.email, cred.password)}
                      className={`w-full text-left p-4 ${colors.bg} rounded-xl text-sm border-2 ${colors.border} transition-all duration-200 group`}
                      disabled={loading}
                    >
                      <div className="flex items-center">
                        <div className={`w-10 h-10 ${colors.iconBg} rounded-full flex items-center justify-center mr-3 transition-colors`}>
                          {getIcon(cred.icon)}
                        </div>
                        <div>
                          <div className={`font-semibold ${colors.text}`}>{cred.role}</div>
                          <div className={`${colors.subtext} text-xs`}>{cred.email} • {cred.description}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
