import { Router } from 'express';
import { GetAllCategoriesQuery } from '../queries/get-all-categories.query';
import { GetAllProductsQuery } from '../queries/get-all-products.query';
import { GetCategoryByIdQuery } from '../queries/get-category-by-id.query';
import { GetProductByIdQuery } from '../queries/get-product-by-id.query';

export const createQueryRouter = (
  getAllProductsQuery: GetAllProductsQuery,
  getProductByIdQuery: GetProductByIdQuery,
  getAllCategoriesQuery: GetAllCategoriesQuery,
  getCategoryByIdQuery: GetCategoryByIdQuery
): Router => {
  const router = Router();

  router.get('/products', async (_req, res, next) => {
    try {
      const products = await getAllProductsQuery.execute();
      res.json(products);
    } catch (error) {
      next(error);
    }
  });

  router.get('/products/:id', async (req, res, next) => {
    try {
      const product = await getProductByIdQuery.execute(req.params.id);
      if (!product) {
        res.status(404).json({ message: 'Product not found' });
        return;
      }

      res.json(product);
    } catch (error) {
      next(error);
    }
  });

  router.get('/categories', async (_req, res, next) => {
    try {
      const categories = await getAllCategoriesQuery.execute();
      res.json(categories);
    } catch (error) {
      next(error);
    }
  });

  router.get('/categories/:id', async (req, res, next) => {
    try {
      const category = await getCategoryByIdQuery.execute(req.params.id);
      if (!category) {
        res.status(404).json({ message: 'Category not found' });
        return;
      }

      res.json(category);
    } catch (error) {
      next(error);
    }
  });

  return router;
};
