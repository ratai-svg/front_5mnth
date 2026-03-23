import "./MovieCard.css";

function MovieCard({ movie, onAdd, isAdded }) {
  return (
    <div className="card">
      <img src={movie.poster} alt={movie.title} />

      <h3>{movie.title}</h3>
      <p>{movie.year}</p>

      <button onClick={() => onAdd(movie)} disabled={isAdded}>
        {isAdded ? "Added" : "Add to Favorites"}
      </button>
    </div>
  );
}

export default MovieCard;