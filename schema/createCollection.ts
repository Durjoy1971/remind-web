import { CollectionColors } from '@/lib/constants';
import {z} from 'zod';

export const createCollectionSchema = z.object({
  name: z.string().min(4, 'Collection name must be at least 4 characters').max(100, 'Collection name must be less than 100 characters'),
  color: z.string().refine(color => Object.keys(CollectionColors).includes(color), {message: 'Invalid collection color'}),
});

export type CreateCollectionSchemaType = z.infer<typeof createCollectionSchema>;