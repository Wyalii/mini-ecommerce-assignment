import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/database";
import Order from "@/models/Order";

type Context = {
  params: Promise<{ id: string }>;
};

// GET

export async function GET(request: Request, { params }: Context) {
  try {
    await connectDB();

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid Order ID",
        },
        { status: 400 },
      );
    }

    const order = await Order.findById(id);
    if (!order) {
      return NextResponse.json(
        {
          success: false,
          message: "Order not found :((",
        },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      order,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to retrieve order",
      },
      { status: 500 },
    );
  }
}
