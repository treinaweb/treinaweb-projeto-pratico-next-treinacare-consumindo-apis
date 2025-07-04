export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  profilePicture: string;
  rating: number;
}

export interface AppointmentsWithDoctor {
  id: string;
  date: string;
  time: string;
  status: string;
  doctor: Doctor;
}

export interface User {
  name?: string;
  email?: string;
  avatar?: string;
}