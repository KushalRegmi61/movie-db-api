import React from "react";

const MovieCard = ({
  movie: { title, vote_average, poster_path, release_date, original_language },
}) => {
  return (
    <div className="movie-card">
      <img
        src={
          poster_path
            ? `https://image.tmdb.org/t/p/w500${poster_path}`
            : "/no-poster.svg"
        }
        alt={`${title} Poster`}
      />
      <div className="mt-4">
        <h3 className="text-white">{title}</h3>

        <div className="content">
          <div className="rating">
            <img src="/star.svg" alt="star icon" />
            <p className="vote">
              {vote_average ? vote_average.toFixed(1) : "N/A"}
            </p>
          </div>
          <span>•</span>
          <p className="language text-white">
            {original_language ? original_language.toUpperCase() : "N/A"}
          </p>
          <span>•</span>
          <p className="release-year text-white">
            {release_date ? release_date.split("-")[0] : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
