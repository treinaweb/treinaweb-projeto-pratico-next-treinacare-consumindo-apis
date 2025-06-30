import { Badge } from "./ui/badge";

interface SpecialtyFilterProps {
  specialties: string[];
  onFilterChange: (specialty: string | null) => void;
  selectedSpecialty: string | null;
}

export default function SpecialtyFilter({
  specialties, 
  onFilterChange,
  selectedSpecialty} : SpecialtyFilterProps) {
  return (
    <div className="mb-4 overflow-hidden">
      <div className="flex overflow-x-auto pb-3 scrollbar-hide -mx-4 px-4 sm:flex sm:flex-wrap sm:justify-center">
        <div className="inline-flex gap-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-3">
         <Badge 
            onClick={() => onFilterChange(null)}
                     className={`whitespace-nowrap cursor-pointer py-2 px-4 rounded-full ${
              !selectedSpecialty 
              ? 'bg-accent text-white hover:bg-accent/90 hover:text-white border-0' 
              : 'bg-[#e6f7f1] border-0 text-[#1c7261] hover:bg-[#d1f0e6]'
            }`}>
          Todas as especialidades
        </Badge>

        {specialties.map((specialty) => (
         <Badge 
            key={specialty}

            onClick={() => onFilterChange(specialty)}
            className={`whitespace-nowrap cursor-pointer py-2 px-4 rounded-full ${
              selectedSpecialty === specialty
                ? 'bg-accent to-white hover:bg-accent/90 hover:text-white border-0' 
                : 'bg-[#e6f7f1] border-0 text-[#1c7261] hover:bg-[#d1f0e6] shadow-sm'
            }`}>
            {specialty}
         </Badge>
        ))}
      </div>
     </div>

    </div>
  )
}