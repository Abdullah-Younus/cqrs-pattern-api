import { SchemaDefinition } from 'mongoose';
import { createReadWriteSchemaFactories } from './schema.factory';

const productBaseFields: SchemaDefinition = {
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 }
};

const { createReadSchema, createWriteSchema } = createReadWriteSchemaFactories({
  baseFields: productBaseFields,
  write: {
    collection: 'products',
    timestamps: true
  },
  read: {
    collection: 'products_read',
    includeStringId: true,
    includeTimestampFields: true,
    indexes: [{ fields: { name: 1 } }]
  }
});

export const createProductWriteSchema = createWriteSchema;
export const createProductReadSchema = createReadSchema;
