import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMuseum, getMural } from '../api/museums';
import { Museum } from '../types/museum';
import { Trash2, ArrowLeft } from 'lucide-react';

const MuseumView = () => {
  const { museumName } = useParams<{ museumName: string }>();
  const navigate = useNavigate();
  const [museum, setMuseum] = useState<Museum | null>(null);
  const [mural, setMural] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!museumName) return;
      try {
        const [museumData, muralData] = await Promise.all([
          getMuseum(museumName),
          getMural(museumName)
        ]);
        setMuseum(museumData);
        setMural(muralData);
      } catch (error) {
        console.error('Error fetching museum data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [museumName]);

  const handleDeleteCase = async (index: number) => {
    // TODO: Implement delete case API call
    console.log('Delete case at index:', index);
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  if (!museum) {
    return <div className="flex justify-center items-center h-screen">Museum not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate(`/museums/${museumName}`)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft size={20} />
          Back to Museum Details
        </button>
        <h1 className="text-3xl font-bold">{museum.name}</h1>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        {mural.map((svg, index) => (
          <div key={index} className="relative group">
            <div 
              className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <button
                onClick={() => handleDeleteCase(index)}
                className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full"
              >
                <Trash2 size={20} />
              </button>
            </div>
            <div 
              className="border rounded-lg p-4 bg-white shadow-sm"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MuseumView; 