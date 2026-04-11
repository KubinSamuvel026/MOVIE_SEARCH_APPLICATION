import React, { useState, useEffect } from "react";
import MovieCard from "./MovieCard";
import "./App.css";

const API_KEY = "YOUR_TMDB_KEY";

const POPULAR_URL =
  `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;

const SEARCH_URL =
  `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=`;

const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    getMovies(POPULAR_URL);
  }, []);

  const getMovies = async (url) => {
    const res = await fetch(url);
    const data = await res.json();
    setMovies(data.results);
  };

  const searchMovies = () => {
    if (searchTerm) {
      getMovies(SEARCH_URL + searchTerm);
      setSearchTerm("");
    }
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>🎬 MovieLand</h2>
        <div className="search">
          <input
            type="text"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button onClick={searchMovies}>Search</button>
        </div>
      </nav>

      {/* MOVIES */}
      <div className="container">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} IMAGE_URL={IMAGE_URL} />
          ))
        ) : (
          <h2 className="empty">No movies found</h2>
        )}
      </div>

      {/* ABOUT */}
      <section className="about">
        <h2>About MovieLand</h2>
        <p>
          MovieLand is a movie discovery app built using React and the TMDB API.
          Search movies, explore trending films, and discover your next favorite movie.
        </p>
      </section>

      {/* FOOTER */}
      <footer>
        <p>Created by Kubin © 2026</p>
      </footer>

    </div>
  );
}
