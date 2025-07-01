"use client";

import Header from "@/components/Header";
import SectionHeader from "@/components/SectionHeader";
import AppointmentCard, { AppointmentCardProps } from "@/components/AppointmentCard";
import SpecialtyFilter from "@/components/SpecialtyFilter";
import DoctorCard from "@/components/DoctorCard";
import { useState } from "react";
import { Doctor } from "@/types/doctor";


interface ClientHomeProps {
  doctors: Doctor[];
}


export default function ClientHome({doctors}: ClientHomeProps) {
  const [visibleDoctorsCount, setVisibleDoctorsCount] = useState(4);
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);
  const appointments: AppointmentCardProps[] = [
  {
    id: "1",
    doctor: doctors[0],
    date: "15 de Maio",
    time: "10:00",
    status: "finalizado"
  },
  {
    id: "2",
    doctor: doctors[1],
    date: "22 de Abril",
    time: "11:00",
    status: "finalizado"
  },
  {
    id: "3",
    doctor: doctors[2],
    date: "30 de setembro",
    time: "12:00",
    status: "aberto"
  }
]

  const specialties = Array.from(new Set(doctors.map(doctor => doctor.specialty)));

  const handleFilterChange = (specialty: string | null) => {
    setSelectedSpecialty(specialty);
    setVisibleDoctorsCount(4);
  }

  const filteredDoctors = selectedSpecialty 
    ? doctors.filter(doctor => doctor.specialty === selectedSpecialty) 
    : doctors;

  const visibleDoctors = filteredDoctors.slice(0, visibleDoctorsCount);
  const hasMoreDoctors = visibleDoctorsCount < filteredDoctors.length;
  
  const loadMoreDoctors = () => {
    const incrementAmout = 4;
    const newCount = Math.min(visibleDoctorsCount + incrementAmout, filteredDoctors.length);
    setVisibleDoctorsCount(newCount);
  }


  return (
   <div>
    <Header />
    <SectionHeader title="Consultas Agendadas" linkText="Ver todas" linkHref="/appointments"/>
    <div className="mt-4 mb-8 sm:grid sm:grid-cols-1 lg:grid-cols-3 gap-4">
      {appointments.map(appointment => (
        <AppointmentCard 
          key={appointment.id} 
          id={appointment.id} 
          doctor={appointment.doctor} 
          date={appointment.date} 
          time={appointment.time} 
          status={appointment.status} />
      ))}
    </div>
    <SectionHeader title="Médicos Disponíveis" />
    <SpecialtyFilter specialties={specialties} onFilterChange={handleFilterChange} selectedSpecialty={selectedSpecialty}/>

    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
      {visibleDoctors.map((doctor) => (
        <DoctorCard 
          key={doctor.id} 
          id={doctor.id} 
          name={doctor.name} 
          specialty={doctor.specialty} 
          rating={doctor.rating} 
          profilePicture={doctor.profilePicture} />
      ))}
    </div>
      {hasMoreDoctors && (
        <div className="mt-8 flex justify-center">
          <button 
            className="bg-accent cursor-pointer text-white px-6 py-3 rounded-2xl hover:bg-accent/90 transition-colors duraiton-200 shadow-md"
            onClick={loadMoreDoctors}
            >
            Mais médicos
          </button>
       </div>
      )}
   </div>
  );
}
