import { Model } from 'mongoose';
import { CategoryWriteDocument } from '../write/models/category-write.model';
import { CategoryReadDocument } from '../read/models/category-read.model';

export const projectCategoryToReadModel = async (
  readModel: Model<CategoryReadDocument>,
  source: {
    id: string;
    name: string;
    description?: string;
    createdAt: Date;
    updatedAt: Date;
  }
): Promise<void> => {
  await readModel.updateOne(
    { _id: source.id },
    {
      $set: {
        name: source.name,
        description: source.description,
        createdAt: source.createdAt,
        updatedAt: source.updatedAt
      }
    },
    { upsert: true }
  );
};

export const mapWriteDocToCategoryProjection = (
  doc: CategoryWriteDocument & { _id: { toString(): string } }
) => {
  return {
    id: doc._id.toString(),
    name: doc.name,
    description: doc.description,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt
  };
};
