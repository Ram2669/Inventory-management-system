import express from 'express';
import { authenticate, requireAdmin, AuthenticatedRequest } from '../middleware/auth';
import { createError, asyncHandler } from '../middleware/errorHandler';
import { transactionLogger } from '../utils/transactionLogger';
import { prisma } from '../index';

const router = express.Router();

/**
 * @swagger
 * /api/reports/transactions:
 *   get:
 *     summary: Get transaction logs (Admin only)
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [SALE, RETURN, REFUND, STOCK_ADJUSTMENT, PURCHASE]
 *       - in: query
 *         name: userId
 *         schema:
 *           type: string
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 100
 *     responses:
 *       200:
 *         description: Transaction logs retrieved successfully
 */
router.get('/transactions', authenticate, requireAdmin, asyncHandler(async (req: AuthenticatedRequest, res) => {
  const { startDate, endDate, type, userId, limit } = req.query;

  const filters: any = {};
  if (startDate) filters.startDate = startDate as string;
  if (endDate) filters.endDate = endDate as string;
  if (type) filters.type = type as string;
  if (userId) filters.userId = userId as string;
  if (limit) filters.limit = parseInt(limit as string);

  const transactions = await transactionLogger.getTransactions(filters);

  res.json({
    success: true,
    message: 'Transaction logs retrieved successfully',
    data: {
      transactions,
      count: transactions.length,
      filters,
    },
  });
}));

/**
 * @swagger
 * /api/reports/financial:
 *   get:
 *     summary: Get financial report (Admin only)
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Financial report generated successfully
 */
router.get('/financial', authenticate, requireAdmin, asyncHandler(async (req: AuthenticatedRequest, res) => {
  const { startDate, endDate } = req.query;

  const filters: any = {};
  if (startDate) filters.startDate = startDate as string;
  if (endDate) filters.endDate = endDate as string;

  const report = await transactionLogger.generateFinancialReport(filters);

  res.json({
    success: true,
    message: 'Financial report generated successfully',
    data: report,
  });
}));

/**
 * @swagger
 * /api/reports/dashboard:
 *   get:
 *     summary: Get dashboard summary (Admin only)
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard summary retrieved successfully
 */
router.get('/dashboard', authenticate, requireAdmin, asyncHandler(async (req: AuthenticatedRequest, res) => {
  // Get today's transactions
  const today = new Date().toISOString().split('T')[0];
  const todayTransactions = await transactionLogger.getTransactions({
    startDate: today,
    endDate: today,
  });

  // Get this week's transactions
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const weekTransactions = await transactionLogger.getTransactions({
    startDate: weekAgo.toISOString().split('T')[0],
  });

  // Get this month's transactions
  const monthAgo = new Date();
  monthAgo.setMonth(monthAgo.getMonth() - 1);
  const monthTransactions = await transactionLogger.getTransactions({
    startDate: monthAgo.toISOString().split('T')[0],
  });

  // Calculate summaries
  const calculateSummary = (transactions: any[]) => {
    const sales = transactions.filter(t => t.type === 'SALE');
    const returns = transactions.filter(t => t.type === 'RETURN');
    
    return {
      totalRevenue: sales.reduce((sum, t) => sum + t.amount, 0),
      totalProfit: sales.reduce((sum, t) => sum + (t.profit || 0), 0),
      totalReturns: returns.reduce((sum, t) => sum + t.amount, 0),
      transactionCount: transactions.length,
      salesCount: sales.length,
      returnsCount: returns.length,
    };
  };

  const todaySummary = calculateSummary(todayTransactions);
  const weekSummary = calculateSummary(weekTransactions);
  const monthSummary = calculateSummary(monthTransactions);

  res.json({
    success: true,
    message: 'Dashboard summary retrieved successfully',
    data: {
      today: todaySummary,
      thisWeek: weekSummary,
      thisMonth: monthSummary,
    },
  });
}));

/**
 * @swagger
 * /api/reports/export:
 *   get:
 *     summary: Export transaction logs as CSV (Admin only)
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [SALE, RETURN, REFUND, STOCK_ADJUSTMENT, PURCHASE]
 *     responses:
 *       200:
 *         description: CSV file generated successfully
 */
router.get('/export', authenticate, requireAdmin, asyncHandler(async (req: AuthenticatedRequest, res) => {
  const { startDate, endDate, type } = req.query;

  const filters: any = {};
  if (startDate) filters.startDate = startDate as string;
  if (endDate) filters.endDate = endDate as string;
  if (type) filters.type = type as string;

  const transactions = await transactionLogger.getTransactions(filters);

  // Generate CSV
  const csvHeaders = [
    'Transaction ID',
    'Timestamp',
    'Type',
    'Amount',
    'Cost',
    'Profit',
    'Reference',
    'User',
    'Role',
    'Payment Method',
    'Customer',
    'Notes',
  ];

  const csvRows = transactions.map(t => [
    t.id,
    t.timestamp,
    t.type,
    t.amount,
    t.cost || 0,
    t.profit || 0,
    t.reference,
    t.userName,
    t.userRole,
    t.details.paymentMethod || '',
    t.details.customerName || '',
    t.details.notes || '',
  ]);

  const csvContent = [
    csvHeaders.join(','),
    ...csvRows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n');

  const filename = `transactions_${startDate || 'all'}_${endDate || 'all'}.csv`;

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.send(csvContent);
}));

/**
 * @swagger
 * /api/reports/weekly-sales-pdf:
 *   get:
 *     summary: Generate weekly sales report PDF (Admin only)
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for the week (defaults to last Monday)
 *     responses:
 *       200:
 *         description: Weekly sales PDF generated successfully
 */
router.get('/weekly-sales-pdf', authenticate, requireAdmin, asyncHandler(async (req: AuthenticatedRequest, res) => {
  const { startDate } = req.query;

  // Calculate week dates
  let weekStart: Date;
  if (startDate) {
    weekStart = new Date(startDate as string);
  } else {
    // Default to last Monday
    const today = new Date();
    const dayOfWeek = today.getDay();
    const daysToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
    weekStart = new Date(today);
    weekStart.setDate(today.getDate() - daysToMonday);
  }

  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);

  // Set time boundaries
  weekStart.setHours(0, 0, 0, 0);
  weekEnd.setHours(23, 59, 59, 999);

  // Get sales data for the week
  const sales = await prisma.sale.findMany({
    where: {
      createdAt: {
        gte: weekStart,
        lte: weekEnd,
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
          product: {
            select: {
              id: true,
              name: true,
              sku: true,
              category: {
                select: {
                  name: true,
                },
              },
            },
          },
        },
      },
    },
    orderBy: [
      { salesPerson: { firstName: 'asc' } },
      { salesPerson: { lastName: 'asc' } },
      { createdAt: 'asc' },
    ],
  });

  // Prepare data for PDF generation
  const reportData = {
    weekStart: weekStart.toISOString().split('T')[0],
    weekEnd: weekEnd.toISOString().split('T')[0],
    sales: sales.map(sale => ({
      id: sale.id,
      saleNumber: sale.saleNumber,
      date: sale.createdAt.toISOString().split('T')[0],
      time: sale.createdAt.toTimeString().split(' ')[0],
      salesPerson: {
        name: `${sale.salesPerson.firstName} ${sale.salesPerson.lastName}`,
        email: sale.salesPerson.email,
      },
      customer: sale.customer ? {
        name: sale.customer.name,
        email: sale.customer.email,
        phone: sale.customer.phone,
      } : null,
      items: sale.saleItems.map(item => ({
        productName: item.product.name,
        sku: item.product.sku,
        category: item.product.category.name,
        quantity: item.quantity,
        unitPrice: Number(item.unitPrice),
        total: Number(item.total),
        discount: Number(item.discount),
      })),
      totalAmount: Number(sale.totalAmount),
      discount: Number(sale.discount),
      tax: Number(sale.tax),
      finalAmount: Number(sale.finalAmount),
      paymentMethod: sale.paymentMethod,
      notes: sale.notes,
    })),
  };

  try {
    // Call ML service to generate PDF
    const mlServiceUrl = process.env.ML_SERVICE_URL || 'http://localhost:3053';
    const response = await fetch(`${mlServiceUrl}/api/reports/weekly-sales-report`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(reportData),
    });

    if (!response.ok) {
      throw new Error(`ML service error: ${response.statusText}`);
    }

    // Get the PDF blob and send it
    const pdfBuffer = await response.arrayBuffer();
    const filename = `SRI_LAKSHMI_ENTERPRISES_Weekly_Sales_${weekStart.toISOString().split('T')[0]}_to_${weekEnd.toISOString().split('T')[0]}.pdf`;

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-Length', pdfBuffer.byteLength.toString());

    res.send(Buffer.from(pdfBuffer));
  } catch (error) {
    console.error('Error generating weekly sales PDF:', error);
    throw createError('Failed to generate weekly sales report', 500);
  }
}));

export default router;
