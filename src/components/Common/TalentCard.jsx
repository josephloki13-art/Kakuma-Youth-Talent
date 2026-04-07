// src/components/Common/TalentCard.jsx
// Card component for displaying talent information
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaMusic, 
  FaDrum,           // Changed from FaDance
  FaPaintBrush, 
  FaFutbol, 
  FaTheaterMasks 
} from 'react-icons/fa';

export const TalentCard = ({ talent }) => {
  // Map categories to icons - using correct icon names
  const categoryIcon = {
    music: <FaMusic />,
    dance: <FaDrum />,        // Changed from FaDance to FaDrum
    art: <FaPaintBrush />,
    sports: <FaFutbol />,
    acting: <FaTheaterMasks />,
  };

  // Get the appropriate icon or default
  const Icon = categoryIcon[talent.category?.toLowerCase()] || <FaMusic />;

  return (
    <Link to={`/talents/${talent.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
        {/* Profile Image */}
        <div className="relative h-48 bg-[#BED4CB]">
          {talent.profilePhoto ? (
            <img 
              src={talent.profilePhoto} 
              alt={talent.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-6xl text-[#87B6BC]">
                {Icon}
              </div>
            </div>
          )}
          
          {/* Category Badge */}
          <span className="absolute top-2 right-2 bg-[#B35656] text-white px-2 py-1 rounded-md text-xs font-semibold">
            {talent.category}
          </span>
        </div>

        {/* Talent Info */}
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-1">
            {talent.name}
          </h3>
          
          <p className="text-sm text-gray-600 mb-2">
            {talent.age} years • {talent.location}
          </p>
          
          <p className="text-sm text-gray-700 line-clamp-2 mb-3">
            {talent.bio || 'No bio available'}
          </p>

          {/* Skills Tags */}
          {talent.skills && talent.skills.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {talent.skills.slice(0, 3).map((skill, index) => (
                <span 
                  key={index}
                  className="text-xs bg-[#F6F09F] text-gray-700 px-2 py-1 rounded-full"
                >
                  {skill}
                </span>
              ))}
              {talent.skills.length > 3 && (
                <span className="text-xs text-gray-500">+{talent.skills.length - 3}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};