import { getAppointments } from "@/backend/service/appointment.service";
import ClientSchedulePage from "@/components/pages/ClientSchedulePage";
import { cookies } from "next/headers";

interface SchedulePagePros{
  params: {
    doctorId: string;
  };
}

export default async function SchedulePage({ params }: SchedulePagePros) {
  const { doctorId } = await params;
  const token = (await cookies()).get("token")?.value;
  let bookedSlots: Record<string, string[]> = {};

  if(token) {
    try {
      const appointments = await getAppointments(token);
      for (const a of appointments) {
        if (!bookedSlots[a.date]) bookedSlots[a.date] = [];
        bookedSlots[a.date].push(a.time);
      }
    } catch (error) {
      console.error("Error fetching appointments:", error);
      bookedSlots = {};
    }
  }
  return <ClientSchedulePage doctorId={doctorId} bookedSlots={bookedSlots} token={token} />
}