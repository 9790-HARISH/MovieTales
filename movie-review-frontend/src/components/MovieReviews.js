import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './MovieReviews.css';

function MovieReviews() {
  const [movies, setMovies] = useState([]);
  const [selectedMovieId, setSelectedMovieId] = useState('');
  const [reviews, setReviews] = useState([]);

  // Get list of movies on load
  useEffect(() => {
    axios.get('http://localhost:8000/api/movies/')
      .then(response => {
        setMovies(response.data);
      });
  }, []);

  // Get reviews whenever a movie is selected
  useEffect(() => {
    if (selectedMovieId) {
      axios.get(`http://localhost:8000/api/reviews/`)
        .then(response => {
          const movieReviews = response.data.filter(
            review => review.movie === parseInt(selectedMovieId)
          );
          setReviews(movieReviews);
        });
    }
  }, [selectedMovieId]);

  return (
    <div className="movie-reviews-container">
      <h2>🎥 See Movie Reviews</h2>

      <select value={selectedMovieId} onChange={e => setSelectedMovieId(e.target.value)}>
        <option value="">Select a Movie</option>
        {movies.map(movie => (
          <option key={movie.id} value={movie.id}>
            {movie.title}
          </option>
        ))}
      </select>

      {selectedMovieId && reviews.length > 0 ? (
        <div className="reviews-list">
          {reviews.map((review, index) => (
            <div className="review-card" key={index}>
              <h3>👤 {review.reviewer_name}</h3>
              <p>⭐ Rating: {review.rating}</p>
              <p>💬 {review.comment}</p>
            </div>
          ))}
        </div>
      ) : selectedMovieId ? (
        <p>No reviews found for this movie.</p>
      ) : (
        <p>Please select a movie to see reviews.</p>
      )}
    </div>
  );
}

export default MovieReviews;
