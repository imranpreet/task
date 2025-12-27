import React from 'react';
import MovieCard from './components/MovieCard';
import { sampleMovies } from './data/sampleMovies';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">🎬 Movie Collection</h1>
        <p className="app-subtitle">Browse our curated selection of movies</p>
      </header>

      <main className="movie-grid">
        {sampleMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            poster={movie.poster}
            title={movie.title}
            year={movie.year}
            rating={movie.rating}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
