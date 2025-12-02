import { Response, NextFunction } from 'express';
import { Category } from '../models/Category';
import { AppError } from '../middlewares/errorHandler';
import { AuthRequest } from '../middlewares/auth';

export const createCategory = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { name, icon, color } = req.body;
    const userId = req.user!.id;

    // Check if category with same name already exists for user
    const existingCategory = await Category.findOne({ userId, name });
    if (existingCategory) {
      throw new AppError('Category with this name already exists', 400);
    }

    const category = await Category.create({
      userId,
      name,
      icon,
      color,
    });

    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      data: { category },
    });
  } catch (error) {
    next(error);
  }
};

export const getCategories = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user!.id;

    const categories = await Category.find({ userId }).sort({ name: 1 });

    res.status(200).json({
      success: true,
      data: {
        categories,
        count: categories.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;
    const { name, icon, color } = req.body;

    const category = await Category.findOneAndUpdate(
      { _id: id, userId },
      { name, icon, color },
      { new: true, runValidators: true }
    );

    if (!category) {
      throw new AppError('Category not found', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Category updated successfully',
      data: { category },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    const category = await Category.findOneAndDelete({ _id: id, userId });

    if (!category) {
      throw new AppError('Category not found', 404);
    }

    res.status(200).json({
      success: true,
      message: 'Category deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
