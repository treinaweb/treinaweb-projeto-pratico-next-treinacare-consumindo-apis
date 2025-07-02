"use client"

import AppointmentCard from "@/components/AppointmentCard";
import Header from "@/components/Header";
import { Badge } from "@/components/ui/badge";
import { AppointmentsWithDoctor } from "@/types/doctor";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type FilterStatus = "todos" | "aberto" | "finalizado";

interface ClientAppointmentsPageProps {
  appointments: AppointmentsWithDoctor[]
}

export default function ClientAppointmentsPage({ appointments }: ClientAppointmentsPageProps) {
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("todos");
  
  const filteredAppointments = filterStatus === "todos" 
  ? appointments
  : appointments.filter(appointment => appointment.status === filterStatus);
  return (
    <div className="bg-background min-h-scren">
      <Header />
      <div className="flex items-center mb-6 mt-4">
        <Link href="/" className="mr-4">
          <ChevronLeft className="h-6 w-6 text-primary"/>
        </Link>
        <h6 className="text-h6 text-center flex-grow">Todas as consultas</h6>
        <div className="w-6"></div>
      </div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-6 mb-4">
        <h2 className="text-lg font-medium mb-3 sm:mb-0">Consultas ({filteredAppointments.length})</h2>
        <div className="flex gap-2">
          <Badge 
            onClick={() => setFilterStatus("todos")}
            className={filterStatus === "todos" ? "cursor-pointer bg-accent text-white hover:text-white p-2 hover:bg-accent" : "hover:text-white text-accent border-accent bg-transparent p-2 hover:bg-accent cursor-pointer"}>
            Todos
          </Badge>
           <Badge 
            onClick={() => setFilterStatus("aberto")}
            className={filterStatus === "aberto" ? "cursor-pointer bg-accent text-white hover:text-white p-2 hover:bg-accent" : "hover:text-white text-accent border-accent bg-transparent p-2 hover:bg-accent cursor-pointer"}>
            Abertos
          </Badge>
           <Badge 
           onClick={() => setFilterStatus("finalizado")}
           className={filterStatus === "finalizado" ? "cursor-pointer bg-accent text-white hover:text-white p-2 hover:bg-accent" : "hover:text-white text-accent border-accent bg-transparent p-2 hover:bg-accent cursor-pointer"}>
            Finalizados
          </Badge>
        </div>
      </div>
      <div className="mt-4 sm:grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAppointments.length > 0 ? (
          filteredAppointments.map(appointment => (
            <AppointmentCard 
            key={appointment.id}
            id={appointment.id}
            doctor={appointment.doctor}
            date={appointment.date}
            time={appointment.time}
            status={appointment.status as "aberto" | "finalizado"}
            />

          ))
        ) : (
          <p className="text-center text-gray-500">Nenhuma consulta encontrada.</p>
        )
        }
      </div>
    </div>
  )
}