"use server"

import { apiFetch } from "./api";

export async function getAppointments(token: string, count?: number, status?: string ) {
  const params = new URLSearchParams();
  if (count) params.append('count', count.toString());
  if (status) params.append('status', status);

  return await apiFetch(`/appointments?${params.toString()}`, {}, token);
}

export async function scheduleAppointment(token: string, doctorId: string, data: string, time: string) {
  return await apiFetch(`/doctors/${doctorId}/schedule`, {
    method: 'POST',
    body: JSON.stringify({ data, time }),
  }, token);
}