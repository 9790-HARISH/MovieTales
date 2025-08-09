// src/components/AddMovie.js
import React, { useState } from 'react';
import axios from 'axios';
import './AddMovie.css';

function AddMovie() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [releaseDate, setReleaseDate] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post('http://localhost:8000/api/movies/', {
        title,
        description,
        release_date: releaseDate,
      });
      alert('✅ Movie added successfully!');
      setTitle('');
      setDescription('');
      setReleaseDate('');
    } catch (error) {
      alert('❌ Failed to add movie. Make sure fields are valid.');
      console.error(error);
    }
  };

  return (
    <div className="add-movie-container">
      <h2>➕ Add New Movie</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Movie Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        ></textarea>
        <input
          type="date"
          value={releaseDate}
          onChange={(e) => setReleaseDate(e.target.value)}
          required
        />
        <button type="submit">Add Movie</button>
      </form>
    </div>
  );
}

export default AddMovie;
