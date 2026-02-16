import { useEffect, useState } from "react";

const STORAGE_KEY = "favorites";

function MovieCard({ movie }) {
  const [isFavorite, setIsFavorite] = useState(false);

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://placehold.co/300x450/667eea/ffffff?text=No+Poster";

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const exists = favorites.some((m) => m.id === movie.id);
    setIsFavorite(exists);
  }, [movie.id]);

  function toggleFavorite() {
    const favorites = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const exists = favorites.some((m) => m.id === movie.id);

    if (exists) {
      const updated = favorites.filter((m) => m.id !== movie.id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setIsFavorite(false);
    } else {
      const updated = [...favorites, movie];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setIsFavorite(true);
    }
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={posterUrl} alt={movie.title} />
      </div>

      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>

        <div className="movie-details">
          <span className="movie-rating">⭐ {movie.vote_average}</span>
          <span className="movie-year">
            {movie.release_date ? movie.release_date.substring(0, 4) : "N/A"}
          </span>
        </div>

        <button className="favorite-button" onClick={toggleFavorite}>
          {isFavorite ? "♥ Remove Favorite" : "♡ Add to Favorites"}
        </button>
      </div>
    </div>
  );
}

export default MovieCard;
