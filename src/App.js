import React, { useState, useMemo } from "react";
import "./App.css";

import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovie from "./components/AddMovie";

function App() {
  const [movies, setMovies] = useState([]);
  const [filters, setFilters] = useState({ title: "", rating: 0 });

  const handleAddMovie = (movie) => {
    setMovies((prev) => [...prev, movie]);
  };

  const handleFilterChange = ({ title, rating }) => {
    setFilters({ title, rating: parseFloat(rating) || 0 });
  };

  const filteredMovies = useMemo(() => {
    return movies.filter((m) => {
      const matchesTitle = m.title
        .toLowerCase()
        .includes(filters.title.toLowerCase());
      const matchesRating = m.rating >= filters.rating;
      return matchesTitle && matchesRating;
    });
  }, [movies, filters]);

  return (
    <div className="App">
      <h1>Movie Collection</h1>
      <AddMovie onAdd={handleAddMovie} />
      <Filter
        titleFilter={filters.title}
        rateFilter={filters.rating}
        onChange={handleFilterChange}
      />
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
