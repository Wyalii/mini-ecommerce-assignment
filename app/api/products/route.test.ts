import { describe, it, expect, vi, beforeEach } from "vitest";
vi.mock("@/lib/database", () => ({
  default: vi.fn(),
}));

vi.mock("@/models/Product", () => ({
  default: {
    find: vi.fn(),
  },
}));

import { GET } from "./route";
import Product from "@/models/Product";
import connectDB from "@/lib/database";

describe("GET /api/products", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return all products", async () => {
    const products = [
      { _id: "1", name: "Laptop", price: 1000 },
      { _id: "2", name: "Phone", price: 500 },
    ];

    vi.mocked(Product.find).mockReturnValue({
      sort: vi.fn().mockResolvedValue(products),
    } as any);

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.products).toEqual(products);

    expect(connectDB).toHaveBeenCalledOnce();
    expect(Product.find).toHaveBeenCalledOnce();
  });

  it("should return an empty array if no products exist", async () => {
    vi.mocked(Product.find).mockReturnValue({
      sort: vi.fn().mockResolvedValue([]),
    } as any);
    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.products).toEqual([]);
  });

  it("should return 500 if database query fails", async () => {
    vi.mocked(Product.find).mockReturnValue({
      sort: vi.fn().mockRejectedValue(new Error("Database error")),
    } as any);
    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.success).toBe(false);
  });
});
