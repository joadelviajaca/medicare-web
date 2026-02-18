import { useEffect, useState } from 'react';
import { getPatients } from '../services/patient.service';
import type { Patient } from '../types';

export const Dashboard = () => {
  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    const token = localStorage.getItem('medicare_token');
    if (token) {
      getPatients(token).then(setPatients).catch(console.error);
    }
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Panel de Control</h1>
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Paciente</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Diagnóstico</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Habitación</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {patients.map(patient => (
              <tr key={patient.id}>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{patient.name}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{patient.condition}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{patient.room}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};