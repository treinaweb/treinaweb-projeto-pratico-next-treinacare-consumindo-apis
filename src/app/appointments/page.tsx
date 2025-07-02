import { getAppointments } from "@/backend/service/appointment.service";
import ClientAppointmentsPage from "@/components/pages/ClientAppointment";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function AppointmentsPage() {
  const token = (await cookies()).get("token")?.value;

  if (!token) {
    redirect("/login");
  }

  const appointments = await getAppointments(token);

  return (
    <ClientAppointmentsPage appointments={appointments}/>
  )
}