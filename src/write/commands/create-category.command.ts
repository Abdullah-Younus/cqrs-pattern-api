import { CategoryDTO, CreateCategoryInput } from '../../shared/types';
import { CategoryWriteRepository } from '../repositories/category-write.repository';
import { CategoryReadRepository } from '../../read/repositories/category-read.repository';
import {
  mapWriteDocToCategoryProjection,
  projectCategoryToReadModel
} from '../../sync/category-projector';

export class CreateCategoryCommand {
  constructor(
    private readonly writeRepo: CategoryWriteRepository,
    private readonly readRepo: CategoryReadRepository
  ) {}

  async execute(input: CreateCategoryInput): Promise<CategoryDTO> {
    const created = await this.writeRepo.create(input);
    const projection = mapWriteDocToCategoryProjection(created);

    await projectCategoryToReadModel(this.readRepo.getModel(), projection);

    return {
      id: projection.id,
      name: projection.name,
      description: projection.description,
      createdAt: projection.createdAt.toISOString(),
      updatedAt: projection.updatedAt.toISOString()
    };
  }
}
