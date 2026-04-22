import { Model } from 'mongoose';
import { CategoryWriteDocument } from '../models/category-write.model';
import { CreateCategoryInput } from '../../shared/types';

export class CategoryWriteRepository {
  constructor(private readonly model: Model<CategoryWriteDocument>) {}

  async create(
    input: CreateCategoryInput
  ): Promise<CategoryWriteDocument & { _id: { toString(): string } }> {
    const payload: { name: string; description?: string } = { name: input.name };

    if (input.description !== undefined) {
      payload.description = input.description;
    }

    const created = await this.model.create(payload);

    return created as CategoryWriteDocument & { _id: { toString(): string } };
  }
}
