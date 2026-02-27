import React, { useState } from "react";
import "./AddMovie.css";

const AddMovie = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState("");
  const [fetching, setFetching] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !posterURL.trim()) {
      // require at least title and poster
      return;
    }
    const newMovie = {
      title: title.trim(),
      description: description.trim(),
      posterURL: posterURL.trim(),
      rating: parseFloat(rating) || 0,
    };
    onAdd(newMovie);
    setTitle("");
    setDescription("");
    setPosterURL("");
    setRating("");
  };

  const fetchPoster = async () => {
    const key = process.env.REACT_APP_OMDB_API_KEY;
    if (!key || !title.trim()) return;
    setFetching(true);
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${key}&t=${encodeURIComponent(
          title.trim(),
        )}`,
      );
      const data = await res.json();
      if (data && data.Poster && data.Poster !== "N/A") {
        setPosterURL(data.Poster);
      }
    } catch (err) {
      console.error("Failed to fetch poster", err);
    } finally {
      setFetching(false);
    }
  };

  return (
    <form className="add-movie-form" onSubmit={handleSubmit}>
      <h2>Add a new movie</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button
        type="button"
        onClick={fetchPoster}
        disabled={fetching || !title.trim()}
      >
        {fetching ? "Looking up..." : "Get Poster from OMDB"}
      </button>
      <input
        type="text"
        placeholder="Poster URL"
        value={posterURL}
        onChange={(e) => setPosterURL(e.target.value)}
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="number"
        placeholder="Rating"
        min="0"
        max="5"
        step="0.1"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />
      <button type="submit">Add Movie</button>
    </form>
  );
};

export default AddMovie;
