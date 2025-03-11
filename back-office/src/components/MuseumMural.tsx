import React from 'react';

interface MuseumMuralProps {
  svgContent: string[];
}

export const MuseumMural: React.FC<MuseumMuralProps> = ({ svgContent }) => {
  return (
    <div className="w-full overflow-auto bg-gray-50 rounded-lg border border-gray-200">
      <div 
        className="w-full h-full"
        dangerouslySetInnerHTML={{ __html: svgContent }}
        style={{
          minWidth: '100%',
          aspectRatio: '2/1', // 4096/2048
        }}
      />
    </div>
  );
};