import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { deleteDraw, getMural } from '../api/museums';
import { ArrowLeft } from 'lucide-react';
import '../css/mural.css';

const MuralView = () => {
  const { museumName } = useParams<{ museumName: string }>();
  const navigate = useNavigate();
  const [mural, setMural] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const muralRef = useRef<HTMLDivElement>(null);

  const fetchMural = async () => {
    if (!museumName) return;
    try {
      const muralData = await getMural(museumName);
      setMural(muralData);
    } catch (error) {
      console.error('Error fetching mural data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMural();
  }, [museumName]);

  useEffect(() => {
    if (!muralRef.current) return;

    const addDeleteIcons = () => {
      const rects = muralRef.current?.querySelectorAll('g');
      if (!rects) return;
      
      rects.forEach((rect) => {
        const location = rect.getAttribute("transform");
        if (!location) return;

        // Extract coordinates from translate(x,y)
        const match = location.match(/translate\((\d+),(\d+)\)/);
        if (!match) return;

        const [_, x, y] = match; // Destructure the matches array
        console.log(`Coordinates: x=${x}, y=${y}`);

        // Add the delete-icon-parent class to the parent element
        rect.setAttribute("class", "delete-icon-parent");

        const svgNS = "http://www.w3.org/2000/svg";
        const img = document.createElementNS(svgNS, "image");
        img.addEventListener("click", (e) => {
          handleDeleteCase(e, { x: parseInt(x), y: parseInt(y) });
        });
        img.setAttributeNS(null, "class", "delete-icon");
        img.setAttributeNS(null, "style", "cursor: pointer;");
        img.setAttributeNS(null, "href", "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z' fill='%23ef4444' stroke='white' stroke-width='2'/%3E%3C/svg%3E");
        img.setAttributeNS(null, "x", x);
        img.setAttributeNS(null, "y", y);
        img.setAttributeNS(null, "width", "60");
        img.setAttributeNS(null, "height", "60");

        rect.parentNode?.appendChild(img);
      });
    };

    // Add a small delay to ensure the SVG is rendered
    const timer = setTimeout(addDeleteIcons, 100);
    return () => clearTimeout(timer);
  }, [mural]);

  const handleDeleteCase = async (e: MouseEvent, coordinates: { x: number, y: number }) => {
    if (!museumName) return;
    
    try {
      await deleteDraw(museumName, coordinates);
      // Refresh the mural after successful deletion
      await fetchMural();
    } catch (error) {
      console.error('Failed to delete draw:', error);
      // You might want to show an error message to the user here
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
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
        <h1 className="text-3xl font-bold">Mural</h1>
      </div>
      
      <div className="grid gap-4">
        <div 
          ref={muralRef}
          className="w-full h-full"
          dangerouslySetInnerHTML={{ __html: mural }}
          style={{
            minWidth: '100%',
            aspectRatio: '2/1',
          }}
        />
      </div>
    </div>
  );
};

export default MuralView; 