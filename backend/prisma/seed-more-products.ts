import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seedMoreProducts() {
  console.log('🌾 Adding more agricultural products...');

  // Get categories and suppliers
  const pesticideCategory = await prisma.category.findFirst({ where: { name: 'Pesticides' } });
  const fertilizerCategory = await prisma.category.findFirst({ where: { name: 'Fertilizers' } });
  const herbicideCategory = await prisma.category.findFirst({ where: { name: 'Herbicides' } });
  const fungicideCategory = await prisma.category.findFirst({ where: { name: 'Fungicides' } });
  
  const agriChemSupplier = await prisma.supplier.findFirst({ where: { name: 'AgriChem Industries' } });
  const greenGrowSupplier = await prisma.supplier.findFirst({ where: { name: 'GreenGrow Fertilizers' } });

  if (!pesticideCategory || !fertilizerCategory || !agriChemSupplier || !greenGrowSupplier) {
    console.log('❌ Required categories or suppliers not found. Please run the main seed first.');
    return;
  }

  // Additional fertilizer products
  const moreProducts = [
    {
      name: 'Urea 46% Nitrogen',
      description: 'High nitrogen content fertilizer for rapid plant growth',
      sku: 'FERT-003',
      barcode: '1234567890103',
      categoryId: fertilizerCategory.id,
      supplierId: greenGrowSupplier.id,
      unitPrice: 28.50,
      costPrice: 20.00,
      wholesalePrice: 24.00,
      mrp: 32.00,
      quantity: 750,
      minStockLevel: 150,
      maxStockLevel: 1500,
    },
    {
      name: 'DAP (Diammonium Phosphate)',
      description: 'Phosphorus-rich fertilizer for root development',
      sku: 'FERT-004',
      barcode: '1234567890104',
      categoryId: fertilizerCategory.id,
      supplierId: greenGrowSupplier.id,
      unitPrice: 35.75,
      costPrice: 25.50,
      wholesalePrice: 30.00,
      mrp: 40.00,
      quantity: 600,
      minStockLevel: 100,
      maxStockLevel: 1200,
    },
    {
      name: 'Potash (Muriate of Potash)',
      description: 'Potassium chloride fertilizer for fruit quality',
      sku: 'FERT-005',
      barcode: '1234567890105',
      categoryId: fertilizerCategory.id,
      supplierId: greenGrowSupplier.id,
      unitPrice: 32.25,
      costPrice: 22.75,
      wholesalePrice: 27.50,
      mrp: 36.00,
      quantity: 500,
      minStockLevel: 80,
      maxStockLevel: 1000,
    },
    {
      name: 'Calcium Nitrate',
      description: 'Water-soluble calcium and nitrogen fertilizer',
      sku: 'FERT-006',
      barcode: '1234567890106',
      categoryId: fertilizerCategory.id,
      supplierId: greenGrowSupplier.id,
      unitPrice: 42.00,
      costPrice: 30.00,
      wholesalePrice: 36.00,
      mrp: 48.00,
      quantity: 400,
      minStockLevel: 60,
      maxStockLevel: 800,
    },
    // Additional pesticides
    {
      name: 'Imidacloprid 17.8% SL',
      description: 'Systemic insecticide for sucking pests',
      sku: 'PEST-002',
      barcode: '1234567890012',
      categoryId: pesticideCategory.id,
      supplierId: agriChemSupplier.id,
      unitPrice: 55.99,
      costPrice: 40.00,
      wholesalePrice: 48.00,
      mrp: 62.00,
      quantity: 300,
      minStockLevel: 40,
      maxStockLevel: 600,
    },
    {
      name: 'Cypermethrin 10% EC',
      description: 'Broad spectrum pyrethroid insecticide',
      sku: 'PEST-003',
      barcode: '1234567890013',
      categoryId: pesticideCategory.id,
      supplierId: agriChemSupplier.id,
      unitPrice: 38.75,
      costPrice: 27.50,
      wholesalePrice: 33.00,
      mrp: 43.00,
      quantity: 450,
      minStockLevel: 70,
      maxStockLevel: 900,
    },
    // Herbicides
    {
      name: 'Glyphosate 41% SL',
      description: 'Non-selective systemic herbicide',
      sku: 'HERB-001',
      barcode: '1234567890201',
      categoryId: herbicideCategory?.id || pesticideCategory.id,
      supplierId: agriChemSupplier.id,
      unitPrice: 48.50,
      costPrice: 34.00,
      wholesalePrice: 41.00,
      mrp: 54.00,
      quantity: 350,
      minStockLevel: 50,
      maxStockLevel: 700,
    },
    {
      name: '2,4-D Amine Salt 58% SL',
      description: 'Selective herbicide for broadleaf weeds',
      sku: 'HERB-002',
      barcode: '1234567890202',
      categoryId: herbicideCategory?.id || pesticideCategory.id,
      supplierId: agriChemSupplier.id,
      unitPrice: 29.99,
      costPrice: 21.00,
      wholesalePrice: 25.50,
      mrp: 33.50,
      quantity: 280,
      minStockLevel: 45,
      maxStockLevel: 560,
    },
    // Fungicides
    {
      name: 'Mancozeb 75% WP',
      description: 'Protective fungicide for various crops',
      sku: 'FUNG-001',
      barcode: '1234567890301',
      categoryId: fungicideCategory?.id || pesticideCategory.id,
      supplierId: agriChemSupplier.id,
      unitPrice: 33.25,
      costPrice: 23.50,
      wholesalePrice: 28.50,
      mrp: 37.00,
      quantity: 320,
      minStockLevel: 55,
      maxStockLevel: 640,
    },
    {
      name: 'Copper Oxychloride 50% WP',
      description: 'Copper-based fungicide and bactericide',
      sku: 'FUNG-002',
      barcode: '1234567890302',
      categoryId: fungicideCategory?.id || pesticideCategory.id,
      supplierId: agriChemSupplier.id,
      unitPrice: 26.75,
      costPrice: 19.00,
      wholesalePrice: 22.75,
      mrp: 30.00,
      quantity: 400,
      minStockLevel: 65,
      maxStockLevel: 800,
    }
  ];

  // Create all products
  for (const productData of moreProducts) {
    await prisma.product.upsert({
      where: { sku: productData.sku },
      update: {},
      create: productData,
    });
  }

  console.log(`✅ Added ${moreProducts.length} more agricultural products`);
}

async function main() {
  await seedMoreProducts();
  console.log('🎉 Additional product seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Additional product seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
