import { Connection } from 'mongoose';
import { createProductWriteSchema } from '../../shared/product.schema';

const productWriteSchema = createProductWriteSchema();

export type ProductWriteDocument = {
  name: string;
  price: number;
  createdAt: Date;
  updatedAt: Date;
};

export const createProductWriteModel = (connection: Connection) => {
  return connection.model<ProductWriteDocument>('ProductWrite', productWriteSchema);
};
