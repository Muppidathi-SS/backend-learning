import { queryResult } from "@/utils/db";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

const verifyPassword = async (
  password: string,
  hashedPassword: string,
): Promise<boolean> => {
  return await bcrypt.compare(password, hashedPassword);
};

export async function POST(req: Request) {
  const body = await req.json();
  const { email, password } = body;
  const query = "SELECT * FROM users WHERE email=$1";
  try {
    const result = await queryResult(query, [email]);
    const user = result[0];
    const hashedPassword = user.password;
    if (await verifyPassword(password, hashedPassword)) {
      return NextResponse.json(
        {
          success: true,
          message: "Logged in successfully",
          data: {
            name: user.name,
            email: user.email,
          },
        },
        { status: 200 },
      );
    }
    return NextResponse.json(
      {
        success: false,
        code: "INVALID_CREDENTIALS",
        message: "Invalid email or password",
      },
      { status: 401 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        code: "USER_NOT_FOUND",
        message: "Unauthorized",
      },
      { status: 401 },
    );
  }
}
