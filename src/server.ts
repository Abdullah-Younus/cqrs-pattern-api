import { createApp } from './app';
import { connectDatabases, disconnectDatabases } from './config/database';
import { env } from './config/env';
import { createCategoryReadModel } from './read/models/category-read.model';
import { createCategoryWriteModel } from './write/models/category-write.model';
import { createProductWriteModel } from './write/models/product-write.model';
import { createProductReadModel } from './read/models/product-read.model';
import { CategoryReadRepository } from './read/repositories/category-read.repository';
import { CategoryWriteRepository } from './write/repositories/category-write.repository';
import { ProductWriteRepository } from './write/repositories/product-write.repository';
import { ProductReadRepository } from './read/repositories/product-read.repository';
import { CreateCategoryCommand } from './write/commands/create-category.command';
import { CreateProductCommand } from './write/commands/create-product.command';
import { GetAllCategoriesQuery } from './read/queries/get-all-categories.query';
import { GetAllProductsQuery } from './read/queries/get-all-products.query';
import { GetCategoryByIdQuery } from './read/queries/get-category-by-id.query';
import { GetProductByIdQuery } from './read/queries/get-product-by-id.query';

const start = async () => {
  const { writeConnection, readConnection } = await connectDatabases();

  const writeModel = createProductWriteModel(writeConnection);
  const readModel = createProductReadModel(readConnection);
  const categoryWriteModel = createCategoryWriteModel(writeConnection);
  const categoryReadModel = createCategoryReadModel(readConnection);

  const writeRepo = new ProductWriteRepository(writeModel);
  const readRepo = new ProductReadRepository(readModel);
  const categoryWriteRepo = new CategoryWriteRepository(categoryWriteModel);
  const categoryReadRepo = new CategoryReadRepository(categoryReadModel);

  const createProductCommand = new CreateProductCommand(writeRepo, readRepo);
  const createCategoryCommand = new CreateCategoryCommand(categoryWriteRepo, categoryReadRepo);
  const getAllProductsQuery = new GetAllProductsQuery(readRepo);
  const getProductByIdQuery = new GetProductByIdQuery(readRepo);
  const getAllCategoriesQuery = new GetAllCategoriesQuery(categoryReadRepo);
  const getCategoryByIdQuery = new GetCategoryByIdQuery(categoryReadRepo);

  const app = createApp({
    createProductCommand,
    createCategoryCommand,
    getAllProductsQuery,
    getProductByIdQuery,
    getAllCategoriesQuery,
    getCategoryByIdQuery
  });

  const server = app.listen(env.port, () => {
    console.log(`CQRS API running on http://localhost:${env.port}`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await disconnectDatabases();
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
};

start().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : 'Failed to start server';
  console.error(message);
  process.exit(1);
});
