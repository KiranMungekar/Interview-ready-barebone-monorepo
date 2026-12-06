import request from "supertest";
import { beforeEach, afterAll, describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { prisma } from "../src/config/prisma.js";

const app = createApp();

describe("Items API", () => {
  beforeEach(async () => {
    await prisma.item.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it("creates, lists, updates, and deletes an item", async () => {
    const createRes = await request(app)
      .post("/api/items")
      .send({ title: "Interview task", description: "Build CRUD", status: "OPEN" })
      .expect(201);

    expect(createRes.body.title).toBe("Interview task");
    const id = createRes.body.id;

    const listRes = await request(app).get("/api/items").expect(200);
    expect(listRes.body).toHaveLength(1);

    const patchRes = await request(app)
      .patch(`/api/items/${id}`)
      .send({ status: "DONE" })
      .expect(200);
    expect(patchRes.body.status).toBe("DONE");

    await request(app).delete(`/api/items/${id}`).expect(204);

    await request(app).get(`/api/items/${id}`).expect(404);
  });

  it("returns 400 on invalid payload", async () => {
    const res = await request(app).post("/api/items").send({ title: "" }).expect(400);
    expect(res.body.error).toBe("Validation failed");
  });
});
