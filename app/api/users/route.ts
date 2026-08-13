import { queryResult } from "@/utils/db";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password } = body;

    const query =
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *";

    const result = await queryResult(query, [name, email, password]);

    return NextResponse.json(
      {
        success: true,
        message: "User registered successfully",
        data: result,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("API Error:", error);

    // PostgreSQL duplicate/unique constraint
    if (error.code === "23505") {
      return NextResponse.json(
        {
          success: false,
          code: "EMAIL_ALREADY_EXISTS",
          message: "Email already exists",
        },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        code: "INTERNAL_SERVER_ERROR",
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}