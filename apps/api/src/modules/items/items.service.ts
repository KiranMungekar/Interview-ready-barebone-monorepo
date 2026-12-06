import type { CreateItemInput, ItemStatus, UpdateItemInput } from "@interview/shared";
import { prisma } from "../../config/prisma.js";
import { HttpError } from "../../middleware/errorHandler.js";

export const itemsService = {
  async list(filters?: { status?: ItemStatus; search?: string }) {
    return prisma.item.findMany({
      where: {
        ...(filters?.status ? { status: filters.status } : {}),
        ...(filters?.search
          ? {
              OR: [
                { title: { contains: filters.search, mode: "insensitive" } },
                { description: { contains: filters.search, mode: "insensitive" } },
              ],
            }
          : {}),
      },
      orderBy: { createdAt: "desc" },
    });
  },

  async getById(id: string) {
    const item = await prisma.item.findUnique({ where: { id } });
    if (!item) {
      throw new HttpError(404, `Item "${id}" not found`);
    }
    return item;
  },

  async create(data: CreateItemInput) {
    return prisma.item.create({ data });
  },

  async update(id: string, data: UpdateItemInput) {
    return prisma.item.update({
      where: { id },
      data,
    });
  },

  async remove(id: string) {
    await prisma.item.delete({ where: { id } });
  },
};
