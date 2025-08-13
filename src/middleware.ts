import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token");
  const pathname = request.nextUrl.pathname;

  if (pathname.startsWith("/auth") && !token) {
    return NextResponse.next();
  }

  if (!pathname.startsWith("/auth") && !token) {
    return NextResponse.redirect(
      new URL("/auth/register?login=true", request.url),
    );
  }
  if (pathname.startsWith("/auth") && token) {
    return NextResponse.redirect(new URL("/", request.url));
  }
}
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
