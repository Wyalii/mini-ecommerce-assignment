import { describe, it, expect, vi, beforeEach } from "vitest";
import mongoose from "mongoose";

vi.mock("@/lib/database", () => ({
  default: vi.fn(),
}));

vi.mock("@/models/Order", () => ({
  default: {
    findById: vi.fn(),
  },
}));

import { GET } from "./route";
import Order from "@/models/Order";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("GET /api/orders/[id]", () => {
  it("should return 400 if ID is invalid", async () => {
    const response = await GET(new Request("http://localhost"), {
      params: Promise.resolve({ id: "invalid-id" }),
    });

    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.success).toBe(false);
    expect(data.message).toBe("Invalid Order ID");

    expect(Order.findById).not.toHaveBeenCalled();
  });

  it("should return 404 if order doesn't exist", async () => {
    vi.mocked(Order.findById).mockResolvedValue(null as any);

    const orderId = new mongoose.Types.ObjectId().toString();

    const response = await GET(new Request("http://localhost"), {
      params: Promise.resolve({ id: orderId }),
    });

    const data = await response.json();

    expect(response.status).toBe(404);
    expect(data.success).toBe(false);
    expect(data.message).toBe("Order not found :((");

    expect(Order.findById).toHaveBeenCalledWith(orderId);
  });

  it("should return 200 if order exists", async () => {
    const orderId = new mongoose.Types.ObjectId();

    const order = {
      _id: orderId,
      items: [
        {
          productId: new mongoose.Types.ObjectId(),
          quantity: 2,
          price: 1000,
        },
      ],
      subtotal: 2000,
      total: 2000,
    };

    vi.mocked(Order.findById).mockResolvedValue(order as any);

    const response = await GET(new Request("http://localhost"), {
      params: Promise.resolve({ id: orderId.toString() }),
    });

    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.order).toEqual(JSON.parse(JSON.stringify(order)));

    expect(Order.findById).toHaveBeenCalledWith(orderId.toString());
  });

  it("should return 500 if something goes wrong", async () => {
    vi.mocked(Order.findById).mockRejectedValue(new Error("Database error"));

    const orderId = new mongoose.Types.ObjectId().toString();

    const response = await GET(new Request("http://localhost"), {
      params: Promise.resolve({ id: orderId }),
    });

    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.success).toBe(false);
    expect(data.message).toBe("Failed to retrieve order");
  });
});
