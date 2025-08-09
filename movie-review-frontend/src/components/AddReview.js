import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AddReview.css';

const AddReview = () => {
  const [movies, setMovies] = useState([]);
  const [movieId, setMovieId] = useState('');
  const [reviewerName, setReviewerName] = useState('');
  const [rating, setRating] = useState('');
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8000/api/movies/')
      .then(response => setMovies(response.data))
      .catch(error => console.error('Error fetching movies:', error));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!movieId || !reviewerName || !rating || !comment) {
      setMessage('Please fill all the fields.');
      return;
    }

    const newReview = {
      movie: movieId,
      reviewer_name: reviewerName,
      rating: rating,
      comment: comment,
    };

    axios.post('http://localhost:8000/api/reviews/', newReview)
      .then(() => {
        setMessage('Review added successfully!');
        setReviewerName('');
        setRating('');
        setComment('');
        setMovieId('');
      })
      .catch(() => setMessage('Error adding review.'));
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <div className="form-title">📝 Add Your Review</div>
        <form onSubmit={handleSubmit}>
          <label>Select Movie</label>
          <select value={movieId} onChange={(e) => setMovieId(e.target.value)}>
            <option value="">-- Select a movie --</option>
            {movies.map((movie) => (
              <option key={movie.id} value={movie.id}>
                {movie.title}
              </option>
            ))}
          </select>

          <label>Reviewer Name</label>
          <input
            type="text"
            value={reviewerName}
            onChange={(e) => setReviewerName(e.target.value)}
            placeholder="Enter your name"
          />

          <label>Rating</label>
          <input
            type="number"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            placeholder="1 to 5"
            min="1"
            max="5"
          />

          <label>Comment</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your review here"
          ></textarea>

          <button type="submit">Submit Review</button>
          {message && <p style={{ marginTop: '10px', color: '#333' }}>{message}</p>}
        </form>
      </div>
    </div>
  );
};

export default AddReview;
