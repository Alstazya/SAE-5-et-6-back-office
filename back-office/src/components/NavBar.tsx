import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { LogOut, Mouse as Museum } from 'lucide-react';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const logout = useAuthStore(state => state.logout);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Link to="/museums" className="flex items-center space-x-2 hover:text-indigo-200">
            <Museum size={24} />
            <span className="font-semibold">Musées</span>
          </Link>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 hover:text-indigo-200"
        >
          <LogOut size={20} />
          <span>Déconnexion</span>
        </button>
      </div>
    </nav>
  );
};