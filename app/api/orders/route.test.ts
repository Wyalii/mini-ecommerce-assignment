import { describe, it, expect, vi, beforeEach } from "vitest";
import mongoose from "mongoose";
import { NextRequest } from "next/server";

vi.mock("@/lib/database", () => ({
  default: vi.fn(),
}));

vi.mock("@/models/Order", () => ({
  default: {
    find: vi.fn(),
    create: vi.fn(),
  },
}));

vi.mock("@/models/Product", () => ({
  default: {
    find: vi.fn(),
  },
}));

import { GET } from "./route";
import { POST } from "./route";
import Order from "@/models/Order";
import Product from "@/models/Product";
import connectDB from "@/lib/database";
beforeEach(() => {
  vi.clearAllMocks();
});

describe("POST /api/orders", () => {
  const createRequest = (body: unknown) => {
    return new NextRequest("http://localhost/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
  };

  it("shout return 400 if order is empty", async () => {
    const response = await POST(createRequest({ items: [] }));
    const data = await response.json();
    expect(response.status).toBe(400);
    expect(data.success).toBe(false);
    expect(data.message).toBe("Order must contain atleast 1 item");
    expect(Product.find).not.toHaveBeenCalled();
    expect(Order.create).not.toHaveBeenCalled();
  });

  it("should return 400 if product ID is invalid", async () => {
    const response = await POST(
      createRequest({
        items: [{ productId: "invalid-id", quantity: 1 }],
      }),
    );

    const data = await response.json();
    expect(response.status).toBe(400);
    expect(data.message).toBe("Invalid product ID");

    expect(Product.find).not.toHaveBeenCalled();
  });

  it("should return 400 if quantity is invalid", async () => {
    const productId = new mongoose.Types.ObjectId().toString();
    const response = await POST(
      createRequest({
        items: [{ productId, quantity: 0 }],
      }),
    );

    const data = await response.json();
    expect(response.status).toBe(400);
    expect(data.message).toBe("One or more products have invalid quantity");

    expect(Product.find).not.toHaveBeenCalled();
  });

  it("should return 404 if one or more products don't exist", async () => {
    const productId = new mongoose.Types.ObjectId().toString();
    vi.mocked(Product.find).mockResolvedValue([]);

    const response = await POST(
      createRequest({
        items: [{ productId, quantity: 1 }],
      }),
    );
    const data = await response.json();
    expect(response.status).toBe(404);
    expect(data.message).toBe("One or more products do not exist");

    expect(Order.create).not.toHaveBeenCalled();
  });

  it("should create an order successfully", async () => {
    const productId = new mongoose.Types.ObjectId().toString();
    const products = [
      {
        _id: productId,
        name: "Laptop",
        description: "some description",
        price: 1000,
        image: "some image url",
      },
    ];

    const createdOrder = {
      _id: new mongoose.Types.ObjectId(),
      items: [
        {
          productId,
          quantity: 2,
          price: 1000,
        },
      ],
      subtotal: 2000,
      total: 2000,
    };

    vi.mocked(Product.find).mockResolvedValue(products as any);
    vi.mocked(Order.create).mockResolvedValue(createdOrder as any);

    const response = await POST(
      createRequest({
        items: [
          {
            productId: productId.toString(),
            quantity: 2,
          },
        ],
      }),
    );

    const data = await response.json();

    expect(response.status).toBe(201);
    expect(data.success).toBe(true);
    expect(data.message).toBe("Order created successfully");

    expect(Product.find).toHaveBeenCalledWith({
      _id: { $in: [productId.toString()] },
    });

    expect(Order.create).toHaveBeenCalledWith({
      items: [
        {
          productId,
          quantity: 2,
          price: 1000,
        },
      ],
      subtotal: 2000,
      total: 2000,
    });
  });

  it("should return 500 if order creation fails", async () => {
    const productId = new mongoose.Types.ObjectId();
    vi.mocked(Product.find).mockResolvedValue([
      {
        _id: productId,
        price: 1000,
      },
    ] as any);

    vi.mocked(Order.create).mockRejectedValue(new Error("Database error"));
    const response = await POST(
      createRequest({
        items: [{ productId: productId.toString(), quantity: 1 }],
      }),
    );
    const data = await response.json();
    expect(response.status).toBe(500);
    expect(data.success).toBe(false);
    expect(data.message).toBe("Failed to create order");
  });
});

// GET test
describe("GET /api/orders", () => {
  it("should return all orders", async () => {
    const orders = [{}];
    vi.mocked(Order.find).mockReturnValue({
      sort: vi.fn().mockResolvedValue(orders),
    } as any);

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.orders).toEqual(orders);

    expect(connectDB).toHaveBeenCalledOnce();
    expect(Order.find).toHaveBeenCalledOnce();
  });

  it("should return 500 if database query fails", async () => {
    vi.mocked(Order.find).mockReturnValue({
      sort: vi.fn().mockRejectedValue(new Error("Database error")),
    } as any);
    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.success).toBe(false);
  });
});
