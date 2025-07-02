import { apiFetch } from "./api";

export async function getUser(token: string) {
  return await apiFetch("/user", {}, token);
}

export async function login(email: string, password: string) {
  return await apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}