import { NextResponse } from "next/server";
import connectDB from "@/lib/database";

export async function GET() {
  try {
    await connectDB();
    return NextResponse.json({
      success: true,
      message: "Connected to Database! yey",
    });
  } catch (error) {
    console.error("database is not connected :(", error);
  }

  return NextResponse.json(
    {
      success: false,
      message: "Database connection failed",
    },
    { status: 500 },
  );
}
