/* eslint-disable @next/next/no-img-element */
import Header from "@/components/Header";
import { ChevronLeft, Clock, Mail, MapPin, Phone, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const doctors = [
  { 
    id: "1", 
    name: "Dra. Márcia Santos", 
    specialty: "Neurologista", 
    rating: 5.0, 
    profilePicture: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80", 
    bio: "Dra. Márcia é especialista em distúrbios neurológicos, com mais de 10 anos de experiência.", 
    location: "Rua Exemplo, 123, São Paulo", 
    phone: "(11) 99999-1111", 
    email: "marcia.santos@email.com", 
    hours: "Seg-Sex: 09:00 - 18:00" 
  },
  { 
    id: "2", 
    name: "Dr. Carlos Lima", 
    specialty: "Cardiologista", 
    rating: 4.9, 
    profilePicture: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80", 
    bio: "Dr. Carlos dedica-se ao tratamento de doenças cardíacas, oferecendo cuidados preventivos e terapêuticos.", 
    location: "Av. Principal, 456, Rio de Janeiro", 
    phone: "(21) 99999-2222", 
    email: "carlos.lima@email.com", 
    hours: "Seg-Qui: 08:00 - 17:00" 
  },
  { 
    id: "3", 
    name: "Dra. Ana Costa", 
    specialty: "Dermatologista", 
    rating: 4.8, 
    profilePicture: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80", 
    bio: "Dra. Ana é especialista em cuidados com a pele, tratando desde acne até condições mais complexas.", 
    location: "Praça Central, 789, Belo Horizonte", 
    phone: "(31) 99999-3333", 
    email: "ana.costa@email.com", 
    hours: "Ter-Sab: 10:00 - 19:00" 
  },
  { 
    id: "4", 
    name: "Dr. Pedro Alves", 
    specialty: "Ortopedista", 
    rating: 5.0, 
    profilePicture: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80", 
    bio: "Dr. Pedro foca em lesões musculoesqueléticas e reabilitação, ajudando pacientes a recuperar a mobilidade.", 
    location: "Rua Secundária, 101, Curitiba", 
    phone: "(41) 99999-4444", 
    email: "pedro.alves@email.com", 
    hours: "Seg-Sex: 08:30 - 17:30" 
  },
];


interface DoctorProfilePageProps {
  params: {
    doctorId: string;
  }
}

export default async function DoctorProfilePage({ params }: DoctorProfilePageProps) {
  const { doctorId } = await params;
  /* const doctor = doctors.find(d => d.id === doctorId); */
  const doctor = doctors[0];


  if(!doctor) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-2xl font-bold">Médico não encontrado</h1>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div className="flex items-center mb-6 mt-4">
        <Link href="/" className="mr-4">
          <ChevronLeft className="h-6 w-6 text-primary"/>
        </Link>
        <h6 className="text-h6 text-center flex-grow">Perfil do Médico</h6>
        <div className="w-6"></div>
      </div>
      <div className="md:grid md:grid-cols-3 md:gap-6">
        <div className="md:col-span-1">
          <div className="bg-white shadow rounded-lg p-4 mb-6 flex md:flex-col items-center space-x-4 md:space-x-0 md:space-y-4">
            <div className="h-16 w-16 md:h-32 md:w-32 flex-shrink-0 rounded-full overflow-hidden">
              <img 
                src={doctor?.profilePicture} 
                alt={doctor?.name} 
                className="h-full w-full object-cover" 
              />
            </div>
            <div className="md:text-center">
              <h4>{doctor.name}</h4>
              <p>{doctor.specialty}</p>
              <div className="flex items-center mt-1 md:justify-center">
                <Star className="h-4 w-4 fill-accent text-accent mr-1" />
                <span className="font-medium">{doctor.rating.toFixed(1)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-4 mb-6 space-y-3 md:mb-0">
            <h3 className="mb-2">Contato e Localização</h3>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 text-accent mr-2" />
                <span>{doctor.location}</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 text-accent mr-2" />
                <span>{doctor.phone}</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 text-accent mr-2" />
                <span>{doctor.email}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 text-accent mr-2" />
                <span>{doctor.hours}</span>
             </div>
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="bg-white rounded-lg shadow p-4 mb-6">
            <h3 className="mb-2">Sobre o Médico</h3>
            <p>{doctor.bio}</p>
          </div>
          <div className="justify-center flex">
         <Link href={`/doctors/${doctor.id}/schedule`}>
           <button 
            className="bg-accent w-70 cursor-pointer text-white px-6 py-3 rounded-2xl hover:bg-accent/90 transition-colors duraiton-200 shadow-md"
            >
            Agendar Consulta
          </button>
         </Link>
       </div>  
        </div>
        
      </div>
    </div>
  )
}