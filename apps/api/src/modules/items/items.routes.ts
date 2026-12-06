import { Router } from "express";
import {
  CreateItemSchema,
  ItemStatusSchema,
  UpdateItemSchema,
} from "@interview/shared";
import { validateBody } from "../../middleware/validate.js";
import { itemsService } from "./items.service.js";

export const itemsRouter = Router();

itemsRouter.get("/", async (req, res) => {
  const statusParsed = ItemStatusSchema.safeParse(req.query.status);
  const search = typeof req.query.search === "string" ? req.query.search : undefined;

  const items = await itemsService.list({
    status: statusParsed.success ? statusParsed.data : undefined,
    search,
  });
  res.json(items);
});

itemsRouter.get("/:id", async (req, res) => {
  const item = await itemsService.getById(req.params.id!);
  res.json(item);
});

itemsRouter.post("/", validateBody(CreateItemSchema), async (req, res) => {
  const created = await itemsService.create(req.body);
  res.status(201).json(created);
});

itemsRouter.patch("/:id", validateBody(UpdateItemSchema), async (req, res) => {
  const updated = await itemsService.update(req.params.id!, req.body);
  res.json(updated);
});

itemsRouter.delete("/:id", async (req, res) => {
  await itemsService.remove(req.params.id!);
  res.status(204).send();
});
