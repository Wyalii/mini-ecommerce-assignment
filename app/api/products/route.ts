import { NextResponse } from "next/server";
import connectDB from "@/lib/database";
import Product from "@/models/Product";

// GET
export async function GET() {
  try {
    await connectDB();
    const products = await Product.find().sort({ createdAt: -1 });
    return NextResponse.json(
      {
        success: true,
        products,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("GET products error: ", error);
    return NextResponse.json(
      {
        success: false,
        message: "failted to retrive products",
      },
      { status: 500 },
    );
  }
}
