"use server"

/* eslint-disable @typescript-eslint/no-explicit-any */
const BASE_API = process.env.NEXT_PUBLIC_BASE_API || 'http://localhost:3000/api';

export async function apiFetch(path: string, options: RequestInit = {}, token?: string) {
  const headers: any = {
    ...(options.headers || {}),
    'Content-Type': 'application/json',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_API}${path}`, {
    ...options,
    credentials: 'include',
    headers,
  }); 

  if(!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'An error occurred while fetching data');
  }

  return response.json();
}