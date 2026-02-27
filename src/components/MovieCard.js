import React from "react";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  const { title, description, posterURL, rating } = movie;

  return (
    <div className="movie-card">
      <img className="movie-poster" src={posterURL} alt={`${title} poster`} />
      <div className="movie-info">
        <h3 className="movie-title">{title}</h3>
        <p className="movie-description">{description}</p>
        <p className="movie-rating">Rating: {rating}</p>
      </div>
    </div>
  );
};

export default MovieCard;
