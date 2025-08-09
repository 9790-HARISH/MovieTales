import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import MovieList from './components/MovieList';
import MovieReviews from './components/MovieReviews';
import AddReview from './components/AddReview';
import AddMovie from './components/AddMovie';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<MovieList />} />
        <Route path="/movies/:id/reviews" element={<MovieReviews />} />
        <Route path="/add-review" element={<AddReview />} />
        <Route path="/add-movie" element={<AddMovie />} />
      </Routes>
    </Router>
  );
}

export default App;
