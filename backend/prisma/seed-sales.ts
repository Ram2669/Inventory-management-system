import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seedSales() {
  console.log('💰 Creating sample sales transactions...');

  // Get sales person (assuming we have one from the main seed)
  const salesPerson = await prisma.user.findFirst({ 
    where: { role: 'SALES' } 
  });

  if (!salesPerson) {
    console.log('❌ No sales person found. Please run the main seed first.');
    return;
  }

  // Get customers
  const customers = await prisma.customer.findMany();
  
  // Get products
  const products = await prisma.product.findMany();

  if (products.length === 0) {
    console.log('❌ No products found. Please run the product seed first.');
    return;
  }

  // Create 4 sales transactions
  const salesData = [
    {
      customerId: customers[0]?.id,
      items: [
        { productId: products[0]?.id, quantity: 2 },
        { productId: products[1]?.id, quantity: 1 }
      ],
      paymentMethod: 'CASH',
      notes: 'Bulk purchase for spring season'
    },
    {
      customerId: customers[1]?.id,
      items: [
        { productId: products[2]?.id, quantity: 5 },
        { productId: products[3]?.id, quantity: 3 }
      ],
      paymentMethod: 'CARD',
      notes: 'Organic farming supplies'
    },
    {
      customerId: customers[2]?.id,
      items: [
        { productId: products[0]?.id, quantity: 10 },
        { productId: products[4]?.id, quantity: 8 }
      ],
      paymentMethod: 'BANK_TRANSFER',
      notes: 'Large farm order - commercial agriculture'
    },
    {
      customerId: customers[0]?.id,
      items: [
        { productId: products[1]?.id, quantity: 3 },
        { productId: products[2]?.id, quantity: 2 },
        { productId: products[3]?.id, quantity: 1 }
      ],
      paymentMethod: 'CASH',
      notes: 'Regular monthly order'
    }
  ];

  for (let i = 0; i < salesData.length; i++) {
    const saleData = salesData[i];
    
    // Calculate totals
    let totalAmount = 0;
    const saleItems = [];

    for (const item of saleData.items) {
      const product = products.find(p => p.id === item.productId);
      if (product) {
        const itemTotal = Number(product.unitPrice) * item.quantity;
        totalAmount += itemTotal;
        
        saleItems.push({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: product.unitPrice,
          total: itemTotal,
          discount: 0
        });
      }
    }

    const discount = totalAmount * 0.05; // 5% discount
    const tax = (totalAmount - discount) * 0.1; // 10% tax
    const finalAmount = totalAmount - discount + tax;

    // Generate sale number
    const saleNumber = `SALE-${Date.now()}-${i + 1}`;

    try {
      const sale = await prisma.$transaction(async (tx) => {
        // Create sale
        const newSale = await tx.sale.create({
          data: {
            saleNumber,
            customerId: saleData.customerId,
            salesPersonId: salesPerson.id,
            totalAmount,
            discount,
            tax,
            finalAmount,
            paymentMethod: saleData.paymentMethod,
            notes: saleData.notes,
            saleItems: {
              create: saleItems,
            },
          },
          include: {
            salesPerson: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
            customer: true,
            saleItems: {
              include: {
                product: true,
              },
            },
          },
        });

        // Update product quantities
        for (const item of saleItems) {
          await tx.product.update({
            where: { id: item.productId },
            data: {
              quantity: {
                decrement: item.quantity,
              },
            },
          });
        }

        return newSale;
      });

      console.log(`✅ Created sale ${sale.saleNumber} for ${sale.customer?.name || 'Walk-in Customer'} - Total: $${finalAmount.toFixed(2)}`);
    } catch (error) {
      console.error(`❌ Failed to create sale ${i + 1}:`, error);
    }
  }
}

async function main() {
  await seedSales();
  console.log('🎉 Sales seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Sales seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
