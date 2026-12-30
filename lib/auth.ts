import { headers } from "next/headers";

export async function getAuthUserId() {
  const requestHeaders = await headers();
  return requestHeaders.get("x-clerk-user-id");
}
