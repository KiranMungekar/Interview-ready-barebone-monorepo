import { z } from "zod";

export const ItemStatusSchema = z.enum(["OPEN", "IN_PROGRESS", "DONE"]);
export type ItemStatus = z.infer<typeof ItemStatusSchema>;

export const CreateItemSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(120),
  description: z.string().trim().max(500).optional().default(""),
  status: ItemStatusSchema.optional().default("OPEN"),
});
export type CreateItemInput = z.infer<typeof CreateItemSchema>;

export const UpdateItemSchema = z.object({
  title: z.string().trim().min(1).max(120).optional(),
  description: z.string().trim().max(500).optional(),
  status: ItemStatusSchema.optional(),
});
export type UpdateItemInput = z.infer<typeof UpdateItemSchema>;

export interface ItemDTO {
  id: string;
  title: string;
  description: string;
  status: ItemStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ApiErrorResponse {
  error: string;
  details?: unknown;
}
