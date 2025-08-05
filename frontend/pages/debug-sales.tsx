import { useState, useEffect } from 'react';
import { apiClient } from '../utils/api';

export default function DebugSales() {
  const [salesData, setSalesData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSalesData();
  }, []);

  const fetchSalesData = async () => {
    try {
      console.log('🔍 Debug: Fetching sales data...');
      
      // Test authentication first
      const authResponse = await apiClient.getCurrentUser();
      console.log('🔐 Auth response:', authResponse);
      
      if (!authResponse.success) {
        setError('Authentication failed');
        setLoading(false);
        return;
      }

      // Test sales API
      const salesResponse = await apiClient.getSales();
      console.log('📊 Sales response:', salesResponse);
      
      if (salesResponse.success) {
        setSalesData(salesResponse.data);
        console.log('✅ Sales data loaded:', salesResponse.data);
      } else {
        setError('Failed to fetch sales: ' + salesResponse.message);
      }
    } catch (err: any) {
      console.error('❌ Error:', err);
      setError('Network error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const testOverviewAPI = async () => {
    try {
      console.log('🔍 Testing overview API...');
      const response = await apiClient.getSalesOverview();
      console.log('📈 Overview response:', response);
      alert('Overview API response: ' + JSON.stringify(response, null, 2));
    } catch (err: any) {
      console.error('❌ Overview API error:', err);
      alert('Overview API error: ' + err.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading debug data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">🔍 Sales Data Debug Page</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Debug Controls</h2>
            <div className="space-x-4">
              <button
                onClick={fetchSalesData}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                🔄 Refresh Data
              </button>
              <button
                onClick={testOverviewAPI}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                📈 Test Overview API
              </button>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            <strong>Error:</strong> {error}
          </div>
        )}

        {salesData && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">📊 Sales Data Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800">Total Sales</h3>
                <p className="text-2xl font-bold text-blue-600">
                  {salesData.sales ? salesData.sales.length : 'N/A'}
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-800">Data Structure</h3>
                <p className="text-sm text-green-600">
                  {salesData.sales ? 'Array of sales' : 'No sales array'}
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-800">Pagination</h3>
                <p className="text-sm text-purple-600">
                  {salesData.pagination ? `Page ${salesData.pagination.page} of ${salesData.pagination.pages}` : 'No pagination'}
                </p>
              </div>
            </div>
          </div>
        )}

        {salesData?.sales && salesData.sales.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">📋 Sales Records</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sale Number</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Staff</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {salesData.sales.slice(0, 5).map((sale: any) => (
                    <tr key={sale.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {sale.saleNumber}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {sale.salesPerson ? `${sale.salesPerson.firstName} ${sale.salesPerson.lastName}` : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ₹{Number(sale.totalAmount || 0).toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(sale.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">🔧 Raw Data</h2>
          <pre className="bg-gray-100 p-4 rounded-lg overflow-auto text-xs">
            {JSON.stringify(salesData, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
