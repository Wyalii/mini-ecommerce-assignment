import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/database";
import Product from "@/models/Product";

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
          message: "Invalid Product ID",
        },
        { status: 400 },
      );
    }

    const product = await Product.findById(id);
    if (!product) {
      return NextResponse.json(
        {
          success: false,
          message: "Product not found :((",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        product,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to retrieve product",
      },
      { status: 500 },
    );
  }
}
