"use server"

import { apiFetch } from "./api"

export async function getDoctors() {
  return await apiFetch('/doctors');
};

export async function getDoctorById(id: string) {
  return await apiFetch(`/doctors/${id}`);
};