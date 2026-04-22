import { Router } from 'express';
import { CreateCategoryCommand } from '../commands/create-category.command';
import { CreateProductCommand } from '../commands/create-product.command';
import { validateCreateCategoryInput } from '../../shared/validate-create-category';
import { validateCreateProductInput } from '../../shared/validate-create-product';

export const createCommandRouter = (
  createProductCommand: CreateProductCommand,
  createCategoryCommand: CreateCategoryCommand
): Router => {
  const router = Router();

  router.post('/products', async (req, res, next) => {
    try {
      const input = validateCreateProductInput(req.body);
      const created = await createProductCommand.execute(input);
      res.status(201).json(created);
    } catch (error) {
      next(error);
    }
  });

  router.post('/categories', async (req, res, next) => {
    try {
      const input = validateCreateCategoryInput(req.body);
      const created = await createCategoryCommand.execute(input);
      res.status(201).json(created);
    } catch (error) {
      next(error);
    }
  });

  return router;
};
