import { Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const PrivateLayout = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar verde médico */}
      <aside className="w-64 bg-medical-dark text-white flex flex-col">
        <div className="h-16 flex items-center px-6 bg-slate-900">
          <span className="text-xl font-bold text-medical-green">MediCare Pro</span>
        </div>
        <div className="p-4">
          <p className="text-sm text-gray-400 mb-4">Bienvenido, Dr. {user?.name}</p>
          <button 
            onClick={logout}
            className="w-full bg-red-900/30 text-red-400 py-2 rounded hover:bg-red-900/50"
          >
            Cerrar Sesión
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
};