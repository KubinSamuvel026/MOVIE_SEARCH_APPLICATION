import React from "react";

const MovieCard = ({ movie, IMAGE_URL }) => {
  const { title, poster_path, vote_average, release_date } = movie;

  return (
    <div className="movie">

      <img
        src={
          poster_path
            ? IMAGE_URL + poster_path
            : "https://via.placeholder.com/400"
        }
        alt={title}
      />

      <div className="movie-info">
        <h3>{title}</h3>
        <span>⭐ {vote_average}</span>
      </div>

      <p className="year">{release_date}</p>

    </div>
  );
};

export default MovieCard;
