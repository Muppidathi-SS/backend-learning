import { queryResult } from "@/utils/db";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, password } = body;
  const query =
    "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *";
  try {
    const result = await queryResult(query, [name, email, password]);
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
