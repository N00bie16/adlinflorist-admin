import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export default clerkMiddleware(async (auth, request) => {
  const { userId } = await auth();
  const requestHeaders = new Headers(request.headers);

  if (userId) {
    requestHeaders.set("x-clerk-user-id", userId);
  } else {
    requestHeaders.delete("x-clerk-user-id");
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};
