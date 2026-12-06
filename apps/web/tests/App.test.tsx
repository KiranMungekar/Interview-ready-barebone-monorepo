import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { App } from "../src/App";
import { itemsApi } from "../src/api/client";

describe("App", () => {
  it("renders fetched items", async () => {
    vi.spyOn(itemsApi, "list").mockResolvedValue([
      {
        id: "1",
        title: "Sample Interview Task",
        description: "Test description",
        status: "OPEN",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]);

    render(<App />);
    expect(await screen.findByText("Sample Interview Task")).toBeInTheDocument();
  });
});
