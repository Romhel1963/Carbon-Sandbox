import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const key = url.searchParams.get("key");
  const sandboxKey = process.env.SANDBOX_KEY;

  // If the visitor didn't provide the right key
  if (key !== sandboxKey) {
    return new NextResponse(
      "<h1 style='font-family: sans-serif; color: #444; text-align: center; margin-top: 20%;'>Access Denied<br/><small>Sandbox requires passcode</small></h1>",
      { status: 401, headers: { "Content-Type": "text/html" } }
    );
  }

  return NextResponse.next();
}

// Run middleware on all pages
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
