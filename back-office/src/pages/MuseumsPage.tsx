import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { getMuseums } from '../api/museums';
import { Pencil, Trash2 } from 'lucide-react';

export const MuseumsPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: museums, isLoading, error } = useQuery({
    queryKey: ['museums'],
    queryFn: getMuseums
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-64px)]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-64px)]">
        <div className="text-red-600">Une erreur est survenue lors du chargement des musées.</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Liste des Musées</h1>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
          Ajouter un musée
        </button>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {museums?.map((museum) => (
          <div 
            key={museum.name} 
            className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => navigate(`/museums/${museum.name}`)}
          >
            {museum.images?.[0] && (
              <img
                src={museum.images[0]}
                alt={museum.name}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800';
                }}
              />
            )}
            <div className="p-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{museum.name}</h2>
              <p className="text-gray-600 mb-4">
                {museum.floors?.length || 0} étages • {museum.tokens?.length || 0} jetons
              </p>
              <div className="flex justify-end space-x-2">
                <button 
                    className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/museums/${museum.name}/mural`);
                      // Logique d'édition à implémenter
                    }}
                  >
                  Modérer la fresque
                </button>
                <button 
                  className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Logique d'édition à implémenter
                  }}
                >
                  <Pencil size={20} />
                </button>
                <button 
                  className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Logique de suppression à implémenter
                  }}
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};