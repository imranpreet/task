import React from 'react';
import './MovieCard.css';

/**
 * MovieCard Component
 * A reusable component to display movie information
 * 
 * @param {Object} props - Component props
 * @param {string} props.poster - URL of the movie poster image
 * @param {string} props.title - Movie title
 * @param {number|string} props.year - Release year
 * @param {number} props.rating - Movie rating (0-10)
 */
const MovieCard = ({ poster, title, year, rating }) => {
  return (
    <div className="movie-card">
      <div className="movie-card-poster">
        <img src={poster} alt={`${title} poster`} />
        <div className="movie-card-rating">
          <span className="rating-star">⭐</span>
          <span className="rating-value">{rating.toFixed(1)}</span>
        </div>
      </div>
      <div className="movie-card-info">
        <h3 className="movie-card-title">{title}</h3>
        <p className="movie-card-year">{year}</p>
      </div>
    </div>
  );
};

export default MovieCard;
