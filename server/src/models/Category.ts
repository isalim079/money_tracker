import mongoose, { Document, Schema } from 'mongoose';

export interface ICategory extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  name: string;
  icon: string;
  color: string;
  createdAt: Date;
  updatedAt: Date;
}

const categorySchema = new Schema<ICategory>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: [true, 'Category name is required'],
      trim: true,
      maxlength: [50, 'Category name must not exceed 50 characters'],
    },
    icon: {
      type: String,
      required: [true, 'Category icon is required'],
      default: 'folder',
    },
    color: {
      type: String,
      required: [true, 'Category color is required'],
      match: [/^#([A-Fa-f0-9]{6})$/, 'Invalid color format. Use hex format (#rrggbb)'],
      default: '#8b5cf6',
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for userId and name to ensure unique category names per user
categorySchema.index({ userId: 1, name: 1 }, { unique: true });

export const Category = mongoose.model<ICategory>('Category', categorySchema);
