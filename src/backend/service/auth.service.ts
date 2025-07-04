import { cookies } from "next/headers";
import { apiFetch } from "./api";

export async function getUser() {
  const token  = (await cookies()).get("token")?.value;
  return await apiFetch("/user", {}, token);
}

export async function login(email: string, password: string) {
  return await apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}