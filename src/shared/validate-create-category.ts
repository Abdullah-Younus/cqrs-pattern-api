import { HttpError } from './http-errors';
import { CreateCategoryInput } from './types';

export const validateCreateCategoryInput = (body: unknown): CreateCategoryInput => {
  if (!body || typeof body !== 'object') {
    throw new HttpError('Body must be a JSON object', 400);
  }

  const payload = body as Record<string, unknown>;
  const name = payload.name;
  const description = payload.description;

  if (typeof name !== 'string' || name.trim().length === 0) {
    throw new HttpError('name is required and must be a non-empty string', 400);
  }

  if (description !== undefined && description !== null) {
    if (typeof description !== 'string' || description.trim().length === 0) {
      throw new HttpError('description must be a non-empty string when provided', 400);
    }
  }

  const result: CreateCategoryInput = {
    name: name.trim()
  };

  if (typeof description === 'string' && description.trim().length > 0) {
    result.description = description.trim();
  }

  return result;
};
