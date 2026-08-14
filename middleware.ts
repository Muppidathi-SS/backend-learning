import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "./lib/auth";

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("auth_token")?.value;

  if (!token) {
    console.log("Your session expired");
    return NextResponse.redirect(new URL("/login?expired=true", request.url));
  }

  try {
    await verifyToken(token);
    return NextResponse.next();
  } catch (error) {
    console.log("Your session expired");
    return NextResponse.redirect(new URL("/login?expired=true", request.url));
  }
}

export const config = {
  matcher: ["/home/:path*"],
};
