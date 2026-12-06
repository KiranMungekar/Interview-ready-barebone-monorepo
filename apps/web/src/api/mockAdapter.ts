import type {
  CreateItemInput,
  ItemDTO,
  ItemStatus,
  UpdateItemInput,
} from "@interview/shared";

const STORAGE_KEY = "interview_starter_mock_items";

const INITIAL_ITEMS: ItemDTO[] = [
  {
    id: "mock-1",
    title: "Mock Task: Build UI state machine",
    description: "Running in offline localStorage mock mode",
    status: "IN_PROGRESS",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "mock-2",
    title: "Mock Task: Add keyboard accessibility",
    description: "Ensure form submit and focus states are clean",
    status: "OPEN",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

function loadStore(): ItemDTO[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ITEMS));
    return [...INITIAL_ITEMS];
  }
  return JSON.parse(raw) as ItemDTO[];
}

function saveStore(items: ItemDTO[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

const delay = (ms = 120) => new Promise((r) => setTimeout(r, ms));

export const mockItemsAdapter = {
  async list(filters?: { status?: ItemStatus; search?: string }): Promise<ItemDTO[]> {
    await delay();
    let items = loadStore();
    if (filters?.status) {
      items = items.filter((i) => i.status === filters.status);
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      items = items.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q),
      );
    }
    return items;
  },

  async create(input: CreateItemInput): Promise<ItemDTO> {
    await delay();
    const now = new Date().toISOString();
    const item: ItemDTO = {
      id: `mock-${crypto.randomUUID().slice(0, 8)}`,
      title: input.title,
      description: input.description ?? "",
      status: input.status ?? "OPEN",
      createdAt: now,
      updatedAt: now,
    };
    const items = [item, ...loadStore()];
    saveStore(items);
    return item;
  },

  async update(id: string, input: UpdateItemInput): Promise<ItemDTO> {
    await delay();
    const items = loadStore();
    const idx = items.findIndex((i) => i.id === id);
    if (idx === -1) throw new Error("Item not found");
    const updated: ItemDTO = {
      ...items[idx]!,
      ...input,
      updatedAt: new Date().toISOString(),
    };
    items[idx] = updated;
    saveStore(items);
    return updated;
  },

  async remove(id: string): Promise<void> {
    await delay();
    const items = loadStore().filter((i) => i.id !== id);
    saveStore(items);
  },
};
