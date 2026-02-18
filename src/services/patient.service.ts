import type  { Patient } from "../types";

const API_URL = 'http://localhost:3000';

export const getPatients = async (token: string): Promise<Patient[]> => {
  const response = await fetch(`${API_URL}/patients`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });

  if (!response.ok) throw new Error('Error al obtener pacientes');
  return response.json();
};