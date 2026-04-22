import { IndexDefinition, IndexOptions, Schema, SchemaDefinition } from 'mongoose';

type IndexConfig = {
  fields: IndexDefinition;
  options?: IndexOptions;
};

type WriteSchemaConfig = {
  collection: string;
  timestamps?: boolean;
};

type ReadSchemaConfig = {
  collection: string;
  includeStringId?: boolean;
  includeTimestampFields?: boolean;
  timestamps?: boolean;
  indexes?: IndexConfig[];
};

type ReadWriteSchemaConfig = {
  baseFields: SchemaDefinition;
  write: WriteSchemaConfig;
  read: ReadSchemaConfig;
};

export type ReadWriteSchemaFactories = {
  createWriteSchema: () => Schema;
  createReadSchema: () => Schema;
};

export const createReadWriteSchemaFactories = (
  config: ReadWriteSchemaConfig
): ReadWriteSchemaFactories => {
  const createWriteSchema = () => {
    return new Schema(config.baseFields, {
      versionKey: false,
      collection: config.write.collection,
      timestamps: config.write.timestamps
    });
  };

  const createReadSchema = () => {
    const fields: SchemaDefinition = {
      ...config.baseFields
    };

    const mutableFields = fields as Record<string, unknown>;

    if (config.read.includeStringId) {
      mutableFields._id = { type: String, required: true };
    }

    if (config.read.includeTimestampFields) {
      mutableFields.createdAt = { type: Date, required: true };
      mutableFields.updatedAt = { type: Date, required: true };
    }

    const schema = new Schema(fields, {
      versionKey: false,
      collection: config.read.collection,
      timestamps: config.read.timestamps
    });

    if (config.read.indexes) {
      for (const index of config.read.indexes) {
        schema.index(index.fields, index.options);
      }
    }

    return schema;
  };

  return { createWriteSchema, createReadSchema };
};
