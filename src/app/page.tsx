import { getAppointments } from "@/backend/service/appointment.service";
import { getDoctors } from "@/backend/service/doctor.service";
import ClientHome from "@/components/pages/ClientHomePage";
import { AppointmentsWithDoctor, Doctor } from "@/types/types";
import { cookies } from "next/headers";

export default async function Home() {
  const token = (await cookies()).get('token')?.value;
  const doctors: Doctor[] = await getDoctors();
  let appointments: AppointmentsWithDoctor[] = [];

  if (token) {
    appointments = await getAppointments(token, 2, 'aberto');
  }


  return (
    <ClientHome doctors={doctors} appointments={appointments} token={token}/>
  )
}