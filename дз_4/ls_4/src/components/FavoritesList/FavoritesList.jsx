function FavoritesList({ favorites }) {
  return (
    <div style={{ marginTop: "40px" }}>
      <h2>Favorites</h2>

      {favorites.length === 0 ? (
        <p>Favorites list is empty</p>
      ) : (
        <ul>
          {favorites.map((movie) => (
            <li key={movie.id}>
              {movie.title} ({movie.year})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FavoritesList;