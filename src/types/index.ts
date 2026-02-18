export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'doctor';
}

export interface Patient {
  id: number;
  name: string;
  condition: string;
  room: string;
}

export interface AuthResponse {
  token: string;
}