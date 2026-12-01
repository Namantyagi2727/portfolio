import { NextResponse, type NextRequest } from "next/server";

const TERMINAL_CLIENTS = /^(curl|wget|httpie)\b/i;

export function proxy(request: NextRequest) {
  if (TERMINAL_CLIENTS.test(request.headers.get("user-agent") ?? "")) {
    return NextResponse.rewrite(new URL("/resume.txt", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: "/" };
