import { Connection } from 'mongoose';
import { createProductReadSchema } from '../../shared/product.schema';

const productReadSchema = createProductReadSchema();

export type ProductReadDocument = {
    _id: string;
    name: string;
    price: number;
    createdAt: Date;
    updatedAt: Date;
};

export const createProductReadModel = (connection: Connection) => {
    return connection.model<ProductReadDocument>('ProductRead', productReadSchema);
};
