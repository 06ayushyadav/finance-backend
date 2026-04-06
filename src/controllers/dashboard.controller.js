import { prisma } from "../config/prisma.js";

export const getSummary = async (req, res) => {
  try {
    const userId = req.user.id;

    const income = await prisma.transaction.aggregate({
      _sum: { amount: true },
      where: {
        userId,
        type: "income"
      }
    });

    const expense = await prisma.transaction.aggregate({
      _sum: { amount: true },
      where: {
        userId,
        type: "expense"
      }
    });

    const categoryWise = await prisma.transaction.groupBy({
      by: ["category"],
      _sum: { amount: true },
      where: { userId }
    });
    const recent = await prisma.transaction.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 5
    });

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthly = await prisma.$queryRaw`
      SELECT 
        DATE_TRUNC('month', "date") as month,
        type,
        SUM(amount) as total
      FROM "Transaction"
      WHERE "userId" = ${userId}
      AND "date" >= ${sixMonthsAgo}
      GROUP BY month, type
      ORDER BY month ASC
    `;

    res.json({
      success: true,
      data: {
        totalIncome: income._sum.amount || 0,
        totalExpense: expense._sum.amount || 0,
        netBalance:
          (income._sum.amount || 0) -
          (expense._sum.amount || 0),

        categoryWise,
        recent,
        monthlyTrends: monthly
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};