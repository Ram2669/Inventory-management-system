import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function showDataSummary() {
  console.log('📊 SRI LAKSHMI ENTERPRISES - Business Data Summary');
  console.log('=' .repeat(60));

  // Products summary
  const products = await prisma.product.findMany({
    include: {
      category: true,
      supplier: true,
    },
    orderBy: {
      name: 'asc',
    },
  });

  console.log('\n🌾 AGRICULTURAL PRODUCTS:');
  console.log('-'.repeat(30));
  
  const productsByCategory = products.reduce((acc, product) => {
    const category = product.category.name;
    if (!acc[category]) acc[category] = [];
    acc[category].push(product);
    return acc;
  }, {} as Record<string, any[]>);

  Object.entries(productsByCategory).forEach(([category, categoryProducts]) => {
    console.log(`\n📦 ${category.toUpperCase()} (${categoryProducts.length} products):`);
    categoryProducts.forEach(product => {
      console.log(`  • ${product.name} - $${product.unitPrice} (Stock: ${product.quantity})`);
    });
  });

  // Customers summary
  const customers = await prisma.customer.findMany({
    orderBy: {
      name: 'asc',
    },
  });

  console.log('\n👥 FARMING CUSTOMERS:');
  console.log('-'.repeat(30));
  customers.forEach(customer => {
    console.log(`• ${customer.name}`);
    console.log(`  📧 ${customer.email}`);
    console.log(`  📞 ${customer.phone}`);
    console.log(`  🏡 ${customer.address}`);
    if (customer.farmSize) {
      console.log(`  🚜 Farm Size: ${customer.farmSize} acres`);
    }
    if (customer.farmLocation) {
      console.log(`  📍 Location: ${customer.farmLocation}`);
    }
    console.log('');
  });

  // Sales summary
  const sales = await prisma.sale.findMany({
    include: {
      customer: true,
      salesPerson: {
        select: {
          firstName: true,
          lastName: true,
        },
      },
      saleItems: {
        include: {
          product: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  console.log('\n💰 RECENT SALES TRANSACTIONS:');
  console.log('-'.repeat(30));
  sales.forEach(sale => {
    console.log(`\n🧾 Sale #${sale.saleNumber}`);
    console.log(`  👤 Customer: ${sale.customer?.name || 'Walk-in Customer'}`);
    console.log(`  👨‍💼 Sales Person: ${sale.salesPerson.firstName} ${sale.salesPerson.lastName}`);
    console.log(`  💳 Payment: ${sale.paymentMethod}`);
    console.log(`  📅 Date: ${sale.createdAt.toLocaleDateString()}`);
    console.log(`  📝 Items:`);
    sale.saleItems.forEach(item => {
      console.log(`    - ${item.product.name} x${item.quantity} @ $${item.unitPrice} = $${item.total}`);
    });
    console.log(`  💵 Total: $${sale.totalAmount} | Discount: $${sale.discount} | Tax: $${sale.tax}`);
    console.log(`  🏆 Final Amount: $${sale.finalAmount}`);
    if (sale.notes) {
      console.log(`  📋 Notes: ${sale.notes}`);
    }
  });

  // Statistics
  const totalProducts = products.length;
  const totalCustomers = customers.length;
  const totalSales = sales.length;
  const totalRevenue = sales.reduce((sum, sale) => sum + Number(sale.finalAmount), 0);
  const totalInventoryValue = products.reduce((sum, product) => sum + (Number(product.unitPrice) * product.quantity), 0);

  console.log('\n📈 BUSINESS STATISTICS:');
  console.log('-'.repeat(30));
  console.log(`🏪 Total Products: ${totalProducts}`);
  console.log(`👥 Total Customers: ${totalCustomers}`);
  console.log(`🛒 Total Sales: ${totalSales}`);
  console.log(`💰 Total Revenue: $${totalRevenue.toFixed(2)}`);
  console.log(`📦 Inventory Value: $${totalInventoryValue.toFixed(2)}`);

  console.log('\n🎉 Sri Lakshmi Enterprises system is ready with comprehensive agricultural data!');
}

async function main() {
  await showDataSummary();
}

main()
  .catch((e) => {
    console.error('❌ Error showing data summary:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
