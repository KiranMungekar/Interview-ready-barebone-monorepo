import type {
  ApiErrorResponse,
  CreateItemInput,
  ItemDTO,
  ItemStatus,
  UpdateItemInput,
} from "@interview/shared";
import { mockItemsAdapter } from "./mockAdapter";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";
export const IS_MOCK_MODE = import.meta.env.VITE_USE_MOCK_API === "true";

async function http<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = (await res.json()) as ApiErrorResponse;
      if (body.error) message = body.error;
    } catch {
      // ignore non-JSON body
    }
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const itemsApi = {
  list(filters?: { status?: ItemStatus; search?: string }): Promise<ItemDTO[]> {
    if (IS_MOCK_MODE) return mockItemsAdapter.list(filters);
    const params = new URLSearchParams();
    if (filters?.status) params.set("status", filters.status);
    if (filters?.search) params.set("search", filters.search);
    const qs = params.toString();
    return http<ItemDTO[]>(`/items${qs ? `?${qs}` : ""}`);
  },

  create(input: CreateItemInput): Promise<ItemDTO> {
    if (IS_MOCK_MODE) return mockItemsAdapter.create(input);
    return http<ItemDTO>("/items", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  update(id: string, input: UpdateItemInput): Promise<ItemDTO> {
    if (IS_MOCK_MODE) return mockItemsAdapter.update(id, input);
    return http<ItemDTO>(`/items/${id}`, {
      method: "PATCH",
      body: JSON.stringify(input),
    });
  },

  remove(id: string): Promise<void> {
    if (IS_MOCK_MODE) return mockItemsAdapter.remove(id);
    return http<void>(`/items/${id}`, { method: "DELETE" });
  },
};
