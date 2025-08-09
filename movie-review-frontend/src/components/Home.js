import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-card">
        <h1 className="home-title">🎬 Movie Reviews</h1>
        <div className="home-buttons">
          <Link to="/movies" className="home-button">🎥 Movie List</Link>
          <Link to="/add-review" className="home-button">📝 Add Review</Link>
          <Link to="/add-movie" className="home-button">➕ Add Movie</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
