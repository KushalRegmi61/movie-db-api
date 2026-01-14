import React, { PureComponent, use, useEffect, useState } from "react";
import Search from "./components/Search";
import Spinner from "./components/Spinner";
import MovieCard from "./components/MovieCard";
import { useDebounce } from "react-use";
import { updateSearchCount, getTrendingMovies } from "./appwrite";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

const API_URL = "https://api.themoviedb.org/3/";

const App = () => {
  const [searchItem, setSearchItem] = useState("");

  const [errorMessage, setErrorMessage] = useState("");

  const [movies, setMovies] = useState([]);

  const [isLoading, setIsLoading] = useState(false);

  const [debounceSearchItem, setDebounceSearchItem] = useState("");

  const [trendingMovies, setTrendingMovies] = useState([]);

  useDebounce(
    () => {
      setDebounceSearchItem(searchItem);
    },
    1000,
    [searchItem]
  );

  const fetchTrendingMovies = async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const movies = await getTrendingMovies();
      setTrendingMovies(movies || []);
    } catch (error) {
      console.error("Error fetching trending movies:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchMovies = async (query = "") => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const endpoint = query
        ? `${API_URL}search/movie?query=${encodeURIComponent(query)}`
        : `${API_URL}discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.Response === "False") {
        setErrorMessage(data.Error);
        setMovies([]);
        return;
      }

      setMovies(data.results || []);

      // update the count
      if (query && data.results && data.results.length > 0) {
        await updateSearchCount(query, data.results[0]);
      }
    } catch (error) {
      setErrorMessage("Failed to fetch movies. Please try again later.");
      console.error("Error fetching movies:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(debounceSearchItem);
  }, [debounceSearchItem]);

  useEffect(() => {
    fetchTrendingMovies();
  }, []);

  return (
    <main background="/hero-bg.svg">
      <div className="pattern">
        <div className="wrapper">
          <header>
            <img src="./hero-img.png" alt="" />
            <h1>
              Find <span className="text-gradient text-center"> Movie </span>
              You'll Love <br /> without Hassle
            </h1>
            <Search searchItem={searchItem} setSearchItem={setSearchItem} />
          </header>

          {isLoading && trendingMovies.length === 0 ? (
            <div className="loading">
              <Spinner />
            </div>
          ) : errorMessage ? (
            <div className="error-message">{errorMessage}</div>
          ) : (
            trendingMovies.length > 0 && (
              <section className="trending">
                <h2>Trending Searches</h2>
                <ul>
                  {trendingMovies.map((movie, index) => (
                    <li key={movie.$id}>
                      <p>{index + 1}</p>
                      <img src={movie.poster_url} alt={movie.searchTerm} />
                    </li>
                  ))}
                </ul>
              </section>
            )
          )}

          <div className="all-movies">
            <h2 className="mt-[40]">All Movies</h2>

            {isLoading ? (
              <div className="loading">
                <Spinner />
              </div>
            ) : errorMessage ? (
              <div className="error-message">{errorMessage}</div>
            ) : movies.length === 0 ? (
              <div className="no-results text-white">
                Oops! No movies found.
              </div>
            ) : (
              <ul className="movie-list">
                {movies.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default App;
