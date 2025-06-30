/* eslint-disable @next/next/no-img-element */

import { ArrowUpRight, Star } from "lucide-react";
import Link from "next/link";

interface DoctorCardProps {
  id: string;
  name: string;
  specialty: string;
  profilePicture: string;
  rating: number;
}

export default function DoctorCard({id, name, specialty, profilePicture, rating}: DoctorCardProps) {
  return (
    <Link href={`/doctors/${id}`}>
      <div className="bg-white rounded-3xl p-3 mb-7 relative">
        <div className="relative">
          <img 
            src={profilePicture}
            alt={`Dr(a). ${name}`}
            width={200}
            height={300}
            className="w-full h-40 object-cover rounded-2xl"
          />
          <div className="absolute bottom-3 right-2 bg-white rounded-full py-1 px-3 flex items-center gapt-1">
            <Star className="h-4 w-4 fill-accent text-accent-foreground" />
            <span className="font-medium">{rating.toFixed(1)}</span>
          </div>
        </div>
        <div className="px-4 pt-2 pb-4 text-center mb-3">
          <h3 className="text-h3 mb-1 truncate overflow-hidden whitespace-nowrap">{name}</h3>
          <p>{specialty}</p>
        </div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 z-10">
          <button className="bg-accent text-white p-2 rounded-full">
            <ArrowUpRight className="h-11 w-11" />
          </button>
        </div>
      </div>
    </Link>
  )
}

