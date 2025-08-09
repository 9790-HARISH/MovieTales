import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './MovieList.css';

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:8000/api/movies/')
      .then(res => res.json())
      .then(data => setMovies(data))
      .catch(err => console.error('Error:', err));
  }, []);

  return (
    <div className="list-container">
      <h2>🎞️ Available Movies</h2>
      <ul>
        {movies.map(movie => (
          <li key={movie.id} onClick={() => navigate(`/movies/${movie.id}/reviews`)}>
            <h3>{movie.title}</h3>
            <p>{movie.description}</p>
            <small>📅 {movie.release_date}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MovieList;
