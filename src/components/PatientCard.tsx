import { Activity, MapPin } from "lucide-react";
import type { Patient } from "../types";

interface Props {
  patient: Patient;
}

export const PatientCard = ({ patient }: Props) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md border-l-4 border-blue-500 hover:shadow-lg transition">
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-bold text-gray-800">{patient.name}</h3>
        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-semibold">
          {patient.room}
        </span>
      </div>
      <div className="mt-3 text-gray-600 flex items-center gap-2">
        <Activity size={18} className="text-red-500" />
        <span>{patient.condition}</span>
      </div>
      <div className="mt-1 text-gray-400 text-sm flex items-center gap-2">
         <MapPin size={16} />
         <span>Habitación {patient.room}</span>
      </div>
    </div>
  );
};