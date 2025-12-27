import React from 'react';

/**
 * MovieCard Component (Tailwind Version)
 * A reusable component to display movie information using Tailwind CSS
 * 
 * @param {Object} props - Component props
 * @param {string} props.poster - URL of the movie poster image
 * @param {string} props.title - Movie title
 * @param {number|string} props.year - Release year
 * @param {number} props.rating - Movie rating (0-10)
 */
const MovieCardTailwind = ({ poster, title, year, rating }) => {
  return (
    <div className="w-[280px] bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
      <div className="relative w-full h-[420px] overflow-hidden bg-gray-100">
        <img 
          src={poster} 
          alt={`${title} poster`}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1 font-semibold">
          <span className="text-base">⭐</span>
          <span className="text-yellow-400 text-sm">{rating.toFixed(1)}</span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 leading-snug">
          {title}
        </h3>
        <p className="text-sm text-gray-600 font-medium">{year}</p>
      </div>
    </div>
  );
};

export default MovieCardTailwind;
