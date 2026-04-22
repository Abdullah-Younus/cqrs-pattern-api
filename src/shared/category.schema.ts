import { SchemaDefinition } from 'mongoose';
import { createReadWriteSchemaFactories } from './schema.factory';

const categoryBaseFields: SchemaDefinition = {
  name: { type: String, required: true, trim: true },
  description: { type: String, required: false, trim: true }
};

const { createReadSchema, createWriteSchema } = createReadWriteSchemaFactories({
  baseFields: categoryBaseFields,
  write: {
    collection: 'categories',
    timestamps: true
  },
  read: {
    collection: 'categories_read',
    includeStringId: true,
    includeTimestampFields: true,
    indexes: [{ fields: { name: 1 } }]
  }
});

export const createCategoryWriteSchema = createWriteSchema;
export const createCategoryReadSchema = createReadSchema;
