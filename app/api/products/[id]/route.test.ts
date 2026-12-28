import { describe, it, expect, vi, beforeEach } from "vitest";
vi.mock("@/lib/database", () => ({
  default: vi.fn(),
}));

vi.mock("@/models/Product", () => ({
  default: {
    findById: vi.fn(),
  },
}));
import { GET } from "./route";
import mongoose from "mongoose";
import connectDB from "@/lib/database";
import Product from "@/models/Product";

beforeEach(() => {
  vi.clearAllMocks();
});

it("should return 400 for invalid ID", async () => {
  const response = await GET(new Request("http://localhost"), {
    params: Promise.resolve({ id: "invalid-id" }),
  });
  const data = await response.json();

  expect(response.status).toBe(400);
  expect(data.success).toBe(false);
  expect(data.message).toBe("Invalid Product ID");

  expect(Product.findById).not.toHaveBeenCalled();
});

it("should return 404 if product doesn't exist", async () => {
  vi.mocked(Product.findById).mockResolvedValue(null as any);

  const response = await GET(new Request("http://localhost"), {
    params: Promise.resolve({ id: new mongoose.Types.ObjectId().toString() }),
  });

  const data = await response.json();

  expect(response.status).toBe(404);
  expect(data.success).toBe(false);
  expect(data.message).toBe("Product not found :((");
});

it("should return 200 if product exists", async () => {
  const product = {
    _id: new mongoose.Types.ObjectId(),
    name: "Laptop",
    price: 1000,
  };

  vi.mocked(Product.findById).mockResolvedValue(product as any);

  const response = await GET(new Request("http://localhost"), {
    params: Promise.resolve({ id: product._id.toString() }),
  });

  const data = await response.json();

  expect(response.status).toBe(200);
  expect(data.success).toBe(true);
  expect(data.product).toEqual(JSON.parse(JSON.stringify(product)));
});

it("should return 500 if something goes wrong", async () => {
  vi.mocked(Product.findById).mockRejectedValue(new Error("Database error"));

  const response = await GET(new Request("http://localhost"), {
    params: Promise.resolve({ id: new mongoose.Types.ObjectId().toString() }),
  });

  const data = await response.json();

  expect(response.status).toBe(500);
  expect(data.success).toBe(false);
  expect(data.message).toBe("Failed to retrieve product");
});
