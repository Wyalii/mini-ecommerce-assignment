import { NextResponse } from "next/server";
import connectDB from "@/lib/database";
import Product from "@/models/Product";

// GET

export async function GET() {
  try {
    await connectDB();
    const products = await Product.find().sort({ createdAt: -1 });
    return NextResponse.json({
      success: true,
      products,
    });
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

// POST
export async function POST(request: Request) {
  try {
    await connectDB();
    const body = await request.json();
    const { name, description, price, image, category, stock } = body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof description !== "string" ||
      !description.trim() ||
      typeof category !== "string" ||
      !category.trim() ||
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      price < 0 ||
      (stock !== undefined && (!Number.isInteger(stock) || stock < 0))
    ) {
      return NextResponse.json(
        {
          success: false,
          message: " invalid product data",
        },
        { status: 400 },
      );
    }

    const product = await Product.create({
      name,
      description,
      price,
      image,
      category,
      stock,
    });
    return NextResponse.json(
      {
        success: true,
        message: "Product created succesfully :)",
        product,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST product error: ", error);
    return NextResponse.json(
      {
        success: false,
        message: "failted to retrive products",
      },
      { status: 500 },
    );
  }
}
