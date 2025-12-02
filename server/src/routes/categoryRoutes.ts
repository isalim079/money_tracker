import { Router } from 'express';
import { body } from 'express-validator';
import {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
} from '../controllers/categoryController';
import { authenticate } from '../middlewares/auth';
import { validate } from '../middlewares/validate';

const router = Router();

// All routes require authentication
router.use(authenticate);

/**
 * @route   POST /api/categories
 * @desc    Create a new category
 * @access  Private
 */
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Category name is required'),
    body('icon').trim().notEmpty().withMessage('Category icon is required'),
    body('color')
      .matches(/^#([A-Fa-f0-9]{6})$/)
      .withMessage('Color must be in hex format (#rrggbb)'),
    validate,
  ],
  createCategory
);

/**
 * @route   GET /api/categories
 * @desc    Get all categories
 * @access  Private
 */
router.get('/', getCategories);

/**
 * @route   PUT /api/categories/:id
 * @desc    Update category
 * @access  Private
 */
router.put(
  '/:id',
  [
    body('name').optional().trim().notEmpty().withMessage('Category name cannot be empty'),
    body('icon').optional().trim().notEmpty().withMessage('Category icon cannot be empty'),
    body('color')
      .optional()
      .matches(/^#([A-Fa-f0-9]{6})$/)
      .withMessage('Color must be in hex format (#rrggbb)'),
    validate,
  ],
  updateCategory
);

/**
 * @route   DELETE /api/categories/:id
 * @desc    Delete category
 * @access  Private
 */
router.delete('/:id', deleteCategory);

export default router;
