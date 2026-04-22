import { Model } from 'mongoose';
import { CategoryReadDocument } from '../models/category-read.model';
import { CategoryDTO } from '../../shared/types';

export class CategoryReadRepository {
  constructor(private readonly model: Model<CategoryReadDocument>) {}

  async findAll(): Promise<CategoryDTO[]> {
    const docs = await this.model.find().sort({ createdAt: -1 }).lean().exec();

    return docs.map((doc) => ({
      id: doc._id,
      name: doc.name,
      description: doc.description,
      createdAt: doc.createdAt.toISOString(),
      updatedAt: doc.updatedAt.toISOString()
    }));
  }

  async findById(id: string): Promise<CategoryDTO | null> {
    const doc = await this.model.findById(id).lean().exec();
    if (!doc) {
      return null;
    }

    return {
      id: doc._id,
      name: doc.name,
      description: doc.description,
      createdAt: doc.createdAt.toISOString(),
      updatedAt: doc.updatedAt.toISOString()
    };
  }

  getModel(): Model<CategoryReadDocument> {
    return this.model;
  }
}
