import { queryResult } from "@/utils/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const query = "SELECT * FROM students";
    const data = await queryResult(query);
    return Response.json(data);
  } catch (error) {
    return Response.json({ error: String(error) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log("POST BODY:", body);
    const { id, name, age, isvote } = body;
    const data = await queryResult(
      `INSERT INTO students (id, name, age, isvote)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [id, name, age, isvote],
    );
    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to create student" },
      { status: 500 },
    );
  }
}
