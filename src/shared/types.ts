export type CreateProductInput = {
  name: string;
  price: number;
};

export type ProductDTO = {
  id: string;
  name: string;
  price: number;
  createdAt: string;
  updatedAt: string;
};

export type CreateCategoryInput = {
  name: string;
  description?: string;
};

export type CategoryDTO = {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
};
