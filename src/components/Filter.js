import React, { useState, useEffect } from "react";
import "./Filter.css";

const Filter = ({ titleFilter, rateFilter, onChange }) => {
  const [title, setTitle] = useState(titleFilter || "");
  const [rating, setRating] = useState(rateFilter || 0);

  // if parent updates filters keep them in sync
  useEffect(() => {
    setTitle(titleFilter || "");
  }, [titleFilter]);

  useEffect(() => {
    setRating(rateFilter || 0);
  }, [rateFilter]);

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    onChange({ title: e.target.value, rating });
  };

  const handleRatingChange = (e) => {
    const val = e.target.value;
    setRating(val);
    onChange({ title, rating: val });
  };

  return (
    <div className="filter-container">
      <input
        type="text"
        placeholder="Search title..."
        value={title}
        onChange={handleTitleChange}
      />
      <input
        type="number"
        placeholder="Min rating"
        min="0"
        max="5"
        step="0.1"
        value={rating}
        onChange={handleRatingChange}
      />
    </div>
  );
};

export default Filter;
