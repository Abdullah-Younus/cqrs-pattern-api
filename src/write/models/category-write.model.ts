import { Connection } from 'mongoose';
import { createCategoryWriteSchema } from '../../shared/category.schema';

const categoryWriteSchema = createCategoryWriteSchema();

export type CategoryWriteDocument = {
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
};

export const createCategoryWriteModel = (connection: Connection) => {
  return connection.model<CategoryWriteDocument>('CategoryWrite', categoryWriteSchema);
};
