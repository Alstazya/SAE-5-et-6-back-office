import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getMuseum, getMural } from '../api/museums';
import { ArrowLeft, Map, Palette } from 'lucide-react';
import { MuseumMural } from '../components/MuseumMural';

export const MuseumDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { data: museum, isLoading: isLoadingMuseum, error: museumError } = useQuery({
    queryKey: ['museum', id],
    queryFn: () => getMuseum(id!),
  });

  const { data: mural, isLoading: isLoadingMural } = useQuery({
    queryKey: ['mural', museum?.name],
    queryFn: () => getMural(museum!.name),
    enabled: !!museum?.name,
  });

  if (isLoadingMuseum) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-64px)]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (museumError || !museum) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-64px)]">
        <div className="text-red-600">Une erreur est survenue lors du chargement du musée.</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/museums')}
        className="flex items-center text-indigo-600 hover:text-indigo-800 mb-6"
      >
        <ArrowLeft className="mr-2" size={20} />
        Retour à la liste
      </button>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <h1 className="text-3xl font-bold text-gray-900">{museum.name}</h1>
            <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">
              {museum.numberQuests} quêtes
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Map className="mr-2" size={24} />
                Étages
              </h2>
              <div className="space-y-4">
                {museum.floors.map((floor) => (
                  <div
                    key={floor.number}
                    className="bg-gray-50 p-4 rounded-lg"
                  >
                    <h3 className="font-medium text-gray-900">{floor.name}</h3>
                    <div className="mt-2">
                      {Object.keys(floor.quests).length > 0 ? (
                        Object.entries(floor.quests).map(([questType, quests]) => (
                          <div key={questType} className="text-sm text-gray-600">
                            {questType}: {quests.length} mission(s)
                          </div>
                        ))
                      ) : (
                        <span className="text-sm text-gray-500">Aucune quête disponible</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-4">Ressources</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {Object.entries(museum.images).map(([key, path]) => (
                  <div key={key} className="aspect-square relative group">
                    <img
                      src={`http://localhost:8000${path}`}
                      alt={key}
                      className="w-full h-full object-cover rounded-lg"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800';
                      }}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity flex items-center justify-center">
                      <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-sm">
                        {key}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section Fresque */}
          <div className="border-t pt-6 mb-8">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Palette className="mr-2" size={24} />
              Fresque du Musée
            </h2>
            {isLoadingMural ? (
              <div className="flex justify-center items-center h-48">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
              </div>
            ) : mural ? (
              <MuseumMural svgContent={mural} />
            ) : (
              <div className="text-center text-gray-500 py-8">
                Aucun dessin n'a encore été ajouté à la fresque.
              </div>
            )}
          </div>

          <div className="border-t pt-6">
            <h2 className="text-xl font-semibold mb-4">Dialogues</h2>
            <div className="space-y-6">
              {Object.entries(museum.typeDialogues).map(([type, dialogues]) => (
                <div key={type} className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-2">{type}</h3>
                  <div className="space-y-2">
                    {dialogues.map((dialogue, index) => (
                      <div key={index} className="bg-white p-3 rounded border border-gray-200">
                        <div className="flex items-center text-sm text-gray-600 mb-1">
                          <span className="font-medium mr-2">Expression:</span>
                          {dialogue.mascotExpression}
                        </div>
                        <p className="text-gray-800">{dialogue.content}</p>
                        {dialogue.actionLabel && (
                          <div className="mt-2">
                            <span className="inline-block bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded">
                              {dialogue.actionLabel}
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};