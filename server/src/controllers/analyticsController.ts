import { Response, NextFunction } from 'express';
import { Expense } from '../models/Expense';
import { Category } from '../models/Category';
import { AppError } from '../middlewares/errorHandler';
import { AuthRequest } from '../middlewares/auth';

export const getMonthlyAnalytics = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { month, year } = req.query;

    const targetMonth = month ? parseInt(month as string) : new Date().getMonth();
    const targetYear = year ? parseInt(year as string) : new Date().getFullYear();

    const startDate = new Date(targetYear, targetMonth, 1);
    const endDate = new Date(targetYear, targetMonth + 1, 0, 23, 59, 59);

    const expenses = await Expense.find({
      userId,
      date: { $gte: startDate, $lte: endDate },
    });

    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

    // Category breakdown
    const categoryMap = new Map<string, { total: number; count: number }>();
    expenses.forEach((expense) => {
      const existing = categoryMap.get(expense.category) || { total: 0, count: 0 };
      categoryMap.set(expense.category, {
        total: existing.total + expense.amount,
        count: existing.count + 1,
      });
    });

    const byCategory = Array.from(categoryMap.entries()).map(([name, data]) => ({
      category: name,
      total: data.total,
      count: data.count,
      percentage: (data.total / total) * 100,
    }));

    res.status(200).json({
      success: true,
      data: {
        month: targetMonth,
        year: targetYear,
        total,
        transactionCount: expenses.length,
        byCategory: byCategory.sort((a, b) => b.total - a.total),
        recentTransactions: expenses
          .sort((a, b) => b.date.getTime() - a.date.getTime())
          .slice(0, 10),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getYearlyAnalytics = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { year } = req.query;

    const targetYear = year ? parseInt(year as string) : new Date().getFullYear();

    const startDate = new Date(targetYear, 0, 1);
    const endDate = new Date(targetYear, 11, 31, 23, 59, 59);

    const expenses = await Expense.find({
      userId,
      date: { $gte: startDate, $lte: endDate },
    });

    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

    // Monthly breakdown
    const monthlyTotals = Array(12).fill(0);
    const monthlyCount = Array(12).fill(0);

    expenses.forEach((expense) => {
      const month = expense.date.getMonth();
      monthlyTotals[month] += expense.amount;
      monthlyCount[month] += 1;
    });

    const monthlyData = monthlyTotals.map((total, index) => ({
      month: index,
      total,
      count: monthlyCount[index],
    }));

    // Category breakdown
    const categoryMap = new Map<string, { total: number; count: number }>();
    expenses.forEach((expense) => {
      const existing = categoryMap.get(expense.category) || { total: 0, count: 0 };
      categoryMap.set(expense.category, {
        total: existing.total + expense.amount,
        count: existing.count + 1,
      });
    });

    const byCategory = Array.from(categoryMap.entries()).map(([name, data]) => ({
      category: name,
      total: data.total,
      count: data.count,
      percentage: (data.total / total) * 100,
    }));

    res.status(200).json({
      success: true,
      data: {
        year: targetYear,
        total,
        transactionCount: expenses.length,
        monthlyAverage: total / 12,
        monthlyData,
        topCategories: byCategory.sort((a, b) => b.total - a.total),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getCategoryAnalytics = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { category, startDate, endDate } = req.query;

    if (!category) {
      throw new AppError('Category is required', 400);
    }

    const query: any = { userId, category };

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate as string);
      if (endDate) query.date.$lte = new Date(endDate as string);
    }

    const expenses = await Expense.find(query).sort({ date: -1 });

    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const average = expenses.length > 0 ? total / expenses.length : 0;

    res.status(200).json({
      success: true,
      data: {
        category,
        total,
        count: expenses.length,
        average,
        expenses: expenses.slice(0, 20),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getDashboardSummary = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user!.id;

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfYear = new Date(now.getFullYear(), 0, 1);

    // Current month expenses
    const monthExpenses = await Expense.find({
      userId,
      date: { $gte: startOfMonth },
    });

    // Current year expenses
    const yearExpenses = await Expense.find({
      userId,
      date: { $gte: startOfYear },
    });

    const monthTotal = monthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const yearTotal = yearExpenses.reduce((sum, exp) => sum + exp.amount, 0);

    // Get categories
    const categories = await Category.find({ userId });

    res.status(200).json({
      success: true,
      data: {
        currentMonth: {
          total: monthTotal,
          count: monthExpenses.length,
        },
        currentYear: {
          total: yearTotal,
          count: yearExpenses.length,
        },
        categoriesCount: categories.length,
        recentExpenses: monthExpenses
          .sort((a, b) => b.date.getTime() - a.date.getTime())
          .slice(0, 5),
      },
    });
  } catch (error) {
    next(error);
  }
};
