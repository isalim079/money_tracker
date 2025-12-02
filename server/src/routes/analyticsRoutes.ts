import { Router } from 'express';
import {
  getMonthlyAnalytics,
  getYearlyAnalytics,
  getCategoryAnalytics,
  getDashboardSummary,
} from '../controllers/analyticsController';
import { authenticate } from '../middlewares/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

/**
 * @route   GET /api/analytics/monthly
 * @desc    Get monthly analytics
 * @access  Private
 * @query   month, year
 */
router.get('/monthly', getMonthlyAnalytics);

/**
 * @route   GET /api/analytics/yearly
 * @desc    Get yearly analytics
 * @access  Private
 * @query   year
 */
router.get('/yearly', getYearlyAnalytics);

/**
 * @route   GET /api/analytics/category
 * @desc    Get category-specific analytics
 * @access  Private
 * @query   category, startDate, endDate
 */
router.get('/category', getCategoryAnalytics);

/**
 * @route   GET /api/analytics/dashboard
 * @desc    Get dashboard summary
 * @access  Private
 */
router.get('/dashboard', getDashboardSummary);

export default router;
