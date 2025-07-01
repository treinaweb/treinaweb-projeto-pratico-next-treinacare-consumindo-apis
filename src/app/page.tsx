import { getDoctors } from "@/backend/service/doctor.service";
import ClientHome from "@/components/pages/ClientHomePage";
import { Doctor } from "@/types/doctor";

export default async function Home() {
  const doctors: Doctor[] = await getDoctors();

  return (
    <ClientHome doctors={doctors}/>
  )
}