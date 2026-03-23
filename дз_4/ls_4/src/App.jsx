import { useState } from "react";
import FavoritesList from "./components/FavoritesList/FavoritesList";
import MovieCard from "./components/MovieCard/MovieCard";


function App() {
  const movies = [
    {
      id: 1,
      title: "Inception",
      year: 2010,
      poster: "/images/inception.jpg",
    },
    {
      id: 2,
      title: "Interstellar",
      year: 2014,
      poster: "/images/interstellar.jpg",
    },
    {
      id: 3,
      title: "The Dark Knight",
      year: 2008,
      poster: "/images/dark-knight.jpg",
    },
    {
      id: 4,
      title: "Avatar",
      year: 2009,
      poster: "/images/avatar.jpg",
    },
    {
      id: 5,
      title: "Titanic",
      year: 1997,
      poster: "/images/titanic.jpg",
    },
  ];

  const [favorites, setFavorites] = useState([]);

  const addToFavorites = (movie) => {
    if (!favorites.some((fav) => fav.id === movie.id)) {
      setFavorites([...favorites, movie]);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Фильмы</h1>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onAdd={addToFavorites}
            isAdded={favorites.some((fav) => fav.id === movie.id)}
          />
        ))}
      </div>

      <FavoritesList favorites={favorites} />
    </div>
  );
}

export default App;