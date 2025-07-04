"use client";

import { scheduleAppointment } from "@/backend/service/appointment.service";
/* eslint-disable @next/next/no-img-element */
import Header from "@/components/Header";
import { AlertDialog, AlertDialogAction, AlertDialogDescription, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";
import { useState } from "react";

const generateTimeSlots = (startHour: number, endHour: number, 
                            intervalMinutes: number): string[] => 
{
  const slots: string[] = [];
  const startDate = new Date();
  startDate.setHours(startHour, 0, 0, 0);

  const endDate = new Date();
  endDate.setHours(endHour, 0, 0, 0);

  while (startDate < endDate) {
    slots.push(format(startDate, 'HH:mm'));
    startDate.setMinutes(startDate.getMinutes() + intervalMinutes);
  }

  return slots;
}


interface ClientSchedulePagePros{
    doctorId: string;
    bookedSlots: Record<string, string[]>;
    token?: string;
}


export default function ClientSchedulePage({ doctorId, bookedSlots, token }: ClientSchedulePagePros) {
  const router = useRouter();

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | undefined>(undefined);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const timeSlots = generateTimeSlots(8, 18, 30);
  const selectedDateStr = selectedDate ? format(selectedDate, "yyyy-MM-dd") : "";
  const bookekTimes = selectedDateStr ? bookedSlots[selectedDateStr] || [] : [];


  const handleAlertClose = () => {
    setIsAlertOpen(false);
    setSelectedDate(undefined);
    setSelectedTime(undefined);
    router.push(`/appointments`);
  }

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setSelectedTime(undefined); 
  }

  const handleTimeSelect = (time:string) => {
    setSelectedTime(time);
  }

  const handleScheduleClick = async () => {
    if(!token) {
      alert("Você precisa estar logado para agendar uma consulta.");
      redirect("/login");
    }

    if (selectedDate && selectedTime) {
      try {
        await scheduleAppointment(token, doctorId, format(selectedDate, "yyyy-MM-dd"), selectedTime);
        setIsAlertOpen(true);
      } catch (error) {
        console.error("Erro ao agendar consulta:", error);
        alert("Erro ao agendar consulta. Por favor, tente novamente mais tarde.");
      }
    }
  }


  return (
    <div>
      <Header />
      <div className="flex items-center mb-6 mt-4">
        <Link href="/" className="mr-4">
          <ChevronLeft className="h-6 w-6 text-primary"/>
        </Link>
        <h6 className="text-h6 text-center flex-grow">Agendar Consulta</h6>
        <div className="w-6"></div>
      </div>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-auto mb-6 flex justify-center md:justify-start md:pr-8">
            <Calendar
            mode="single" 
            selected={selectedDate}
            onSelect={handleDateSelect}
            locale={ptBR}
            disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
            classNames={{
              day_selected:
                  "bg-accent text-white hover:bg-accent/90 focus:bg-accent focus:text-white rounded-full border-accent",
              day_today: "bg-accent/20 text-accent-foreground rounded-full",
            }}
            />
          </div>
          <div className="flex-1">
           {selectedDate && (
             <div className="mb-6 bg-white rounded-lg shadow-sm p-4">
              <h2 className="font-semibold mb-3 text-primary text-center">
                Horários disponíveis para {format(selectedDate, "PPP", { locale: ptBR })}
              </h2>
              <div className="grid grid-cols-4 gap-2">
                {timeSlots.map((slot) => {
                  const isBooked = bookekTimes.includes(slot);
                  return (
                <Badge 
                  key={slot}
                  onClick={() => !isBooked && handleTimeSelect(slot)}
                                      className={cn(
                        "cursor-pointer justify-center py-2 text-sm font-medium rounded-md border transition-colors",
                        isBooked
                        ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed pointer-events-none"
                        : selectedTime === slot
                          ? "bg-accent text-white border-accent hover:bg-accent/90"
                          : "bg-transparent text-accent border-accent hover:bg-accent/10"
                      )}>
                  {slot}
                  {isBooked && "✓"}
                </Badge>
                  )
                })} 
              </div>
            </div>
           )}
            {selectedDate && selectedTime && (
              <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
               <h2 className="font-semibold mb-3 text-primary text-center">
                Resumo do agendamento
              </h2>
              <p className="text-sm">
                Data: {format(selectedDate, "PPP", { locale: ptBR })}
              </p>
               <p className="text-sm">
                Horário: {selectedTime}
              </p>
              <button 
              onClick={handleScheduleClick}
              className="mt-4 bg-accent w-full cursor-pointer text-white px-6 py-3 rounded-2xl hover:bg-accent/90 transition-colors duraiton-200 shadow-md"
              >
               Agendar Consulta
              </button>
            </div>
            )}

            <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
             <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle className="text-primary">
                  Agendamento Confirmado!
                </AlertDialogTitle>
                <AlertDialogDescription>
                  Sua consulta foi agendada com sucesso para {selectedDate && format(selectedDate, "PPP", { locale: ptBR })} às {selectedTime}.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogAction
                  onClick={handleAlertClose}
                  className="bg-accent text-white hover:bg-accent/90 transition-colors">
                  OK
                </AlertDialogAction>
              </AlertDialogFooter>             
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
    </div>
  )
}