import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/database";
import Order from "@/models/Order";
import mongoose from "mongoose";
import Product from "@/models/Product";
import { calculateSubtotal } from "@/lib/cart";
interface OrderItemInput {
  productId: string;
  quantity: number;
}

interface OrderRequest {
  items: OrderItemInput[];
}

// GET
export async function GET() {
  try {
    await connectDB();
    const orders = await Order.find().sort({ createdAt: -1 });
    return NextResponse.json(
      {
        success: true,
        orders,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("GET orders error: ", error);
    return NextResponse.json(
      {
        success: false,
        message: "failted to retrive orders",
      },
      { status: 500 },
    );
  }
}

// POST
export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body: OrderRequest = await req.json();
    const { items } = body;
    if (items.length == 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Order must contain atleast 1 item",
        },
        { status: 400 },
      );
    }

    const hasInvalidItemId = items.some(
      (item) => !mongoose.Types.ObjectId.isValid(item.productId),
    );
    if (hasInvalidItemId) {
      return NextResponse.json(
        { message: "Invalid product ID" },
        { status: 400 },
      );
    }

    const hasInvalidQuantity = items.some(
      (item) => !Number.isInteger(item.quantity) || item.quantity <= 0,
    );

    if (hasInvalidQuantity) {
      return NextResponse.json(
        { message: "One or more products have invalid quantity" },
        { status: 400 },
      );
    }
    const productIds = items.map((item) => item.productId);
    const products = await Product.find({
      _id: { $in: productIds },
    });

    if (products.length !== items.length) {
      return NextResponse.json(
        { message: "One or more products do not exist" },
        { status: 404 },
      );
    }

    const orderItems = items.map((item) => {
      const product = products.find(
        (product) => product._id.toString() === item.productId,
      );
      return {
        productId: product._id,
        quantity: item.quantity,
        price: product.price,
      };
    });

    let subtotal = calculateSubtotal(orderItems);
    const order = await Order.create({
      items: orderItems,
      subtotal,
      total: subtotal,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Order created successfully",
        order,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST orders error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create order",
      },
      { status: 500 },
    );
  }
}
