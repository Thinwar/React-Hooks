import React from "react";
import MovieCard from "./MovieCard";
import "./MovieList.css";

const MovieList = ({ movies }) => {
  if (!movies.length) {
    return <p>No movies found.</p>;
  }

  return (
    <div className="movie-list">
      {movies.map((m, idx) => (
        <MovieCard key={idx} movie={m} />
      ))}
    </div>
  );
};

export default MovieList;
