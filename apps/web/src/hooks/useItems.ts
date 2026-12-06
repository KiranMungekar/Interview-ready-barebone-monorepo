import { useCallback, useEffect, useState } from "react";
import type {
  CreateItemInput,
  ItemDTO,
  ItemStatus,
  UpdateItemInput,
} from "@interview/shared";
import { itemsApi } from "../api/client";

export function useItems(filters: { status?: ItemStatus; search?: string }) {
  const [items, setItems] = useState<ItemDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await itemsApi.list(filters);
      setItems(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, [filters.status, filters.search]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const createItem = async (input: CreateItemInput) => {
    const created = await itemsApi.create(input);
    setItems((prev) => [created, ...prev]);
  };

  const updateItem = async (id: string, input: UpdateItemInput) => {
    const updated = await itemsApi.update(id, input);
    setItems((prev) => prev.map((item) => (item.id === id ? updated : item)));
  };

  const deleteItem = async (id: string) => {
    await itemsApi.remove(id);
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return { items, loading, error, refresh, createItem, updateItem, deleteItem };
}
