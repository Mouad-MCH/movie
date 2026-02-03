import { useState, useEffect } from "react";
import Search from "./Components/Search";
import MovieCard from "./Components/MovieCard";
import Spinner from "./Components/Spinner";
import { getTrendingMovies, updateSearchCount } from './appwrite.js';
import { useDebounce } from "react-use";


const API_Key = import.meta.env.VITE_API_KEY;


let API_BASE = `https://api.themoviedb.org/3`;

const API_option = {
  method: 'GET',
  headers: {
    "Content-Type": 'application/json',
    Authorization: `Bearer ${API_Key}`,
  },
}

const App = () => {

  const [search, setSearch] = useState('');
  const [messageError, setMessageError] = useState('');
  const [movieList, setMovieList] = useState([]);
  const [loader, setLoader] = useState(false);
  const [debounceSearchTerm, setDebounceSearchTerm] = useState('');
  const [trendingMovies, setTrendingMovies] = useState([]);


  useDebounce(() => setDebounceSearchTerm(search), 500, [search]);

  const fetchMovies = async (query = '') => {

    setLoader(true);

    try {

      let url = query
        ? `${API_BASE}/search/movie?query=${encodeURIComponent(query)}`
        : `${API_BASE}/discover/movie?sort_by=popularity.desc`

      const response = await fetch(url, API_option);

      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }

      let data = await response.json();

      if (data.Response === 'False') {
        setMessageError(data.Error || 'Failed to fetch movies');
      }

      setMovieList(data.results || []);

      if(query && data.results.length > 0) {
        await updateSearchCount(query, data.results[0])
      }

      setMessageError('');

    } catch (error) {
      console.error(error);
      setMessageError('Error fetching movies. Please try again later.')

    } finally {
      setLoader(false)
    }

  }

  const loadTrendingMovies = async () => {
    try {

      const movies = await getTrendingMovies();

      setTrendingMovies(movies);

    }catch(error) {
      console.error(`Error fetching tranding movies: ${error}`);
    }
  }




  useEffect(() => {

    fetchMovies(debounceSearchTerm);

  }, [debounceSearchTerm])

  useEffect(() => {
    loadTrendingMovies()
  }, [])

  return (
    <main>
      <div className="pattern"></div>

      <header className="wrapper">

        <img src="/hero-img.png" alt="" />

        <h1>Find <span className="text-gradient">Movies</span> You'll Love Without the Hassle</h1>

        <Search search={search} setSearch={setSearch} />

      </header>


      {trendingMovies.length > 0 && (
        <section className="trending">
          <h2>Tranding Movies</h2>

          <ul>
            {trendingMovies.map((movie, index) => (
              <li key={movie.$id}>
                <p>{index + 1}</p>
                <img src={movie.poster_url} alt={movie}/>
              </li>
            ))}
          </ul>

        </section>
      )}

      <section className="section">
        <h2 className="mb-5">All movies</h2>

        {
          loader ?
            <Spinner />
            : ""
        }

        {
          messageError?
          <p className="text-red-500 text-sm font-normal">{messageError}</p>
          : ""
        }


        <div className="all-movies">
          <ul>
            {movieList.map((el) => <MovieCard key={el.id} el={el} />)}
          </ul>
        </div>


      </section>

    </main>

  )
}

export default App
