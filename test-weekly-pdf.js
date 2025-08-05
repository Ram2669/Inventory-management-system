const fetch = require('node-fetch');

async function testWeeklyPDF() {
  try {
    console.log('🧪 Testing Weekly Sales PDF Generation...');
    
    // Sample data for testing
    const testData = {
      weekStart: '2025-07-28',
      weekEnd: '2025-08-03',
      sales: [
        {
          id: 'test-1',
          saleNumber: 'SALE-TEST-001',
          date: '2025-07-30',
          time: '14:30:00',
          salesPerson: {
            name: 'Sales Person',
            email: 'sales@srilakshmienterprises.com'
          },
          customer: {
            name: 'Green Valley Farm',
            email: 'farmer@greenvalley.com',
            phone: '+1-555-1001'
          },
          items: [
            {
              productName: 'Urea 46% Nitrogen',
              sku: 'FERT-003',
              category: 'Fertilizers',
              quantity: 4,
              unitPrice: 28.50,
              total: 114.00,
              discount: 0
            }
          ],
          totalAmount: 114.00,
          discount: 0,
          tax: 0,
          finalAmount: 114.00,
          paymentMethod: 'CASH',
          notes: 'Test sale for PDF generation'
        },
        {
          id: 'test-2',
          saleNumber: 'SALE-TEST-002',
          date: '2025-07-30',
          time: '15:45:00',
          salesPerson: {
            name: 'Sales Person',
            email: 'sales@srilakshmienterprises.com'
          },
          customer: {
            name: 'Organic Harvest Co.',
            email: 'organic@harvest.com',
            phone: '+1-555-1002'
          },
          items: [
            {
              productName: 'BioKill Neem Oil',
              sku: 'PEST-001',
              category: 'Pesticides',
              quantity: 2,
              unitPrice: 28.50,
              total: 57.00,
              discount: 0
            },
            {
              productName: 'NPK 20-20-20 Water Soluble',
              sku: 'FERT-001',
              category: 'Fertilizers',
              quantity: 3,
              unitPrice: 22.50,
              total: 67.50,
              discount: 0
            }
          ],
          totalAmount: 124.50,
          discount: 6.23,
          tax: 11.83,
          finalAmount: 130.10,
          paymentMethod: 'CARD',
          notes: 'Organic farming supplies'
        }
      ]
    };

    console.log('📊 Sending test data to ML service...');
    
    const response = await fetch('http://localhost:3053/api/reports/weekly-sales-report', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    console.log('✅ PDF generated successfully!');
    console.log('📄 Response headers:', Object.fromEntries(response.headers.entries()));
    
    // Save the PDF to a file
    const fs = require('fs');
    const buffer = await response.buffer();
    const filename = `SRI_LAKSHMI_ENTERPRISES_Weekly_Sales_Test_${Date.now()}.pdf`;
    
    fs.writeFileSync(filename, buffer);
    console.log(`💾 PDF saved as: ${filename}`);
    console.log(`📏 File size: ${buffer.length} bytes`);
    
    return filename;
    
  } catch (error) {
    console.error('❌ Error testing weekly PDF:', error);
    throw error;
  }
}

// Run the test
testWeeklyPDF()
  .then((filename) => {
    console.log(`🎉 Test completed successfully! PDF: ${filename}`);
    process.exit(0);
  })
  .catch((error) => {
    console.error('💥 Test failed:', error.message);
    process.exit(1);
  });
