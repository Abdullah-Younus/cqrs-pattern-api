import { Connection } from 'mongoose';
import { createCategoryReadSchema } from '../../shared/category.schema';

const categoryReadSchema = createCategoryReadSchema();

export type CategoryReadDocument = {
  _id: string;
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
};

export const createCategoryReadModel = (connection: Connection) => {
  return connection.model<CategoryReadDocument>('CategoryRead', categoryReadSchema);
};
