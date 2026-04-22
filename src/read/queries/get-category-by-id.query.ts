import { CategoryDTO } from '../../shared/types';
import { CategoryReadRepository } from '../repositories/category-read.repository';

export class GetCategoryByIdQuery {
  constructor(private readonly readRepo: CategoryReadRepository) {}

  async execute(id: string): Promise<CategoryDTO | null> {
    return this.readRepo.findById(id);
  }
}
