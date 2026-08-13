import { queryResult } from "@/utils/db";


export async function GET() {
  try {
    const query = "SELECT * FROM users";
    const result = await queryResult(query);
    return Response.json(result, { status: 201 });
  } catch (error) {
    return Response.json({ error: String(error) }, { status: 500 });
  }
}

