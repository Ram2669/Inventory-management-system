import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { apiClient } from '../utils/api';
import AgricultureLayout from '../components/AgricultureLayout';
import AgricultureStatCard from '../components/AgricultureStatCard';
import AgricultureButton from '../components/AgricultureButton';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

interface DashboardStats {
  totalProducts: number;
  totalSales: number;
  totalRevenue: number;
  lowStockItems: number;
  totalEmployees: number;
  pendingReturns: number;
}

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (user) {
      fetchDashboardStats();
    }
  }, [user]);

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);

      // Redirect based on role
      if (parsedUser.role === 'SALES') {
        router.push('/sales-dashboard');
        return;
      } else if (parsedUser.role === 'INVENTORY') {
        router.push('/inventory-dashboard');
        return;
      }
    } catch (err) {
      console.error('Error parsing user data:', err);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      router.push('/login');
      return;
    }

    setLoading(false);
  };

  const fetchDashboardStats = async () => {
    try {
      setLoadingStats(true);

      const [productsRes, salesRes, employeesRes, returnsRes] = await Promise.all([
        apiClient.getProducts(),
        apiClient.getSales(),
        apiClient.getEmployees(),
        apiClient.getReturns()
      ]);

      const products = productsRes.success ? productsRes.data : [];
      const sales = salesRes.success ? (salesRes.data?.sales || salesRes.data || []) : [];
      const employees = employeesRes.success ? employeesRes.data : [];
      const returns = returnsRes.success ? returnsRes.data : [];

      const totalProducts = products.length;
      const totalSales = sales.length;
      const totalRevenue = sales.reduce((sum: number, sale: any) =>
        sum + parseFloat(sale.totalAmount || 0), 0);
      const lowStockItems = products.filter((product: any) =>
        product.quantity <= (product.minStockLevel || 10)).length;
      const totalEmployees = employees.length;
      const pendingReturns = returns.filter((ret: any) =>
        ret.status === 'PENDING').length;

      setStats({
        totalProducts,
        totalSales,
        totalRevenue,
        lowStockItems,
        totalEmployees,
        pendingReturns
      });
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoadingStats(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <>
      <Head>
        <title>SRI LAKSHMI ENTERPRISES - Agricultural Supply Dashboard</title>
      </Head>

      <div className="min-h-screen agriculture-gradient">
        {/* Header */}
        <header className="agriculture-card shadow-lg border-b-2 border-primary-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div className="flex items-center space-x-4">
                {/* Agriculture-themed logo */}
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2M12 21C7.03 21 3 16.97 3 12S7.03 3 12 3 21 7.03 21 12 16.97 21 12 21M12 19C15.86 19 19 15.86 19 12S15.86 5 12 5 5 8.14 5 12 8.14 19 12 19Z"/>
                  </svg>
                </div>
                <div>
                  <h1 className="text-3xl font-display font-bold text-primary-800">SRI LAKSHMI ENTERPRISES</h1>
                  <p className="text-primary-600 font-semibold text-sm tracking-wide">AGRICULTURAL SUPPLY MANAGEMENT</p>
                  <p className="text-agriculture-soil-600 font-medium">Welcome back, {user.firstName} 🌱</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="px-4 py-2 bg-gradient-to-r from-primary-100 to-primary-200 text-primary-800 rounded-full text-sm font-semibold border-2 border-primary-300 shadow-sm">
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd"/>
                    </svg>
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-gradient-to-r from-error-500 to-error-600 hover:from-error-600 hover:to-error-700 text-white px-6 py-2 rounded-xl text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-200 hover:transform hover:-translate-y-0.5"
                >
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd"/>
                    </svg>
                    Logout
                  </span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          {/* Stats Cards */}
          {loadingStats ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="agriculture-card p-6 rounded-2xl shadow-lg animate-pulse">
                  <div className="h-4 bg-primary-200 rounded w-3/4 mb-2"></div>
                  <div className="h-8 bg-primary-300 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : stats && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {/* Total Products Card */}
              <div className="agriculture-card p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-agriculture-crop-500 hover:transform hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-agriculture-crop-600 uppercase tracking-wide">Agricultural Products</h3>
                    <p className="text-3xl font-bold text-agriculture-crop-800 mt-2">{stats.totalProducts}</p>
                    <p className="text-xs text-agriculture-crop-600 mt-1">Items in inventory</p>
                  </div>
                  <div className="w-12 h-12 bg-agriculture-crop-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-agriculture-crop-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Total Sales Card */}
              <div className="agriculture-card p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-agriculture-harvest-500 hover:transform hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-agriculture-harvest-600 uppercase tracking-wide">Total Sales</h3>
                    <p className="text-3xl font-bold text-agriculture-harvest-800 mt-2">{stats.totalSales}</p>
                    <p className="text-xs text-agriculture-harvest-600 mt-1">Completed transactions</p>
                  </div>
                  <div className="w-12 h-12 bg-agriculture-harvest-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-agriculture-harvest-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Total Revenue Card */}
              <div className="agriculture-card p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-primary-500 hover:transform hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-primary-600 uppercase tracking-wide">Total Revenue</h3>
                    <p className="text-3xl font-bold text-primary-800 mt-2">Rs.{stats.totalRevenue.toFixed(2)}</p>
                    <p className="text-xs text-primary-600 mt-1">Gross earnings</p>
                  </div>
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Low Stock Items Card */}
              <div className="agriculture-card p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-warning-500 hover:transform hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-warning-600 uppercase tracking-wide">Low Stock Alert</h3>
                    <p className="text-3xl font-bold text-warning-800 mt-2">{stats.lowStockItems}</p>
                    <p className="text-xs text-warning-600 mt-1">Items need restocking</p>
                  </div>
                  <div className="w-12 h-12 bg-warning-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-warning-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Total Employees Card */}
              <div className="agriculture-card p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-agriculture-soil-500 hover:transform hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-agriculture-soil-600 uppercase tracking-wide">Farm Team</h3>
                    <p className="text-3xl font-bold text-agriculture-soil-800 mt-2">{stats.totalEmployees}</p>
                    <p className="text-xs text-agriculture-soil-600 mt-1">Active employees</p>
                  </div>
                  <div className="w-12 h-12 bg-agriculture-soil-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-agriculture-soil-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Pending Returns Card */}
              <div className="agriculture-card p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-error-500 hover:transform hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-error-600 uppercase tracking-wide">Pending Returns</h3>
                    <p className="text-3xl font-bold text-error-800 mt-2">{stats.pendingReturns}</p>
                    <p className="text-xs text-error-600 mt-1">Awaiting approval</p>
                  </div>
                  <div className="w-12 h-12 bg-error-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-error-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Employee Management</h3>
              <p className="text-gray-600 text-sm mb-4">Manage sales and inventory staff</p>
              <button
                onClick={() => router.push('/admin/employees')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Manage Employees
              </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Return Requests</h3>
              <p className="text-gray-600 text-sm mb-4">Approve or reject return requests</p>
              <button
                onClick={() => router.push('/admin/returns')}
                className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Manage Returns
              </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Products</h3>
              <p className="text-gray-600 text-sm mb-4">Manage your product inventory</p>
              <button
                onClick={() => router.push('/products')}
                className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                View Products
              </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sales Overview</h3>
              <p className="text-gray-600 text-sm mb-4">Monitor sales performance</p>
              <button
                onClick={() => router.push('/admin/sales')}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                View Sales
              </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Analytics</h3>
              <p className="text-gray-600 text-sm mb-4">View inventory analytics</p>
              <button
                onClick={() => router.push('/analytics')}
                className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                View Analytics
              </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Business Reports</h3>
              <p className="text-gray-600 text-sm mb-4">Generate business intelligence reports</p>
              <button
                onClick={() => router.push('/reports')}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Generate Reports
              </button>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}