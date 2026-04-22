import { CategoryDTO } from '../../shared/types';
import { CategoryReadRepository } from '../repositories/category-read.repository';

export class GetAllCategoriesQuery {
  constructor(private readonly readRepo: CategoryReadRepository) {}

  async execute(): Promise<CategoryDTO[]> {
    return this.readRepo.findAll();
  }
}
