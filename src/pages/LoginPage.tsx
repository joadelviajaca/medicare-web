import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, pass);
      navigate('/dashboard');
    } catch {
      setError('Credenciales incorrectas');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-medical-light">
      <div className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold text-medical-primary mb-6 text-center">MediCare Portal</h2>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)}
            className="w-full border p-2 rounded"
          />
          <input 
            type="password" placeholder="Password" value={pass} onChange={e => setPass(e.target.value)}
            className="w-full border p-2 rounded"
          />
          <button type="submit" className="w-full bg-medical-primary text-white py-2 rounded hover:bg-sky-700">
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
};