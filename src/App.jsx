import { useState, useEffect } from "react";
import Search from "./Components/Search";
import MovieCard from "./Components/MovieCard";
import Spinner from "./Components/Spinner";
// import { updateSearchCount } from './appwrite.js';
import Trandings from "./Components/Trandings";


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

      setMessageError('');

    } catch (error) {
      console.error(error);
      setMessageError('Error fetching movies. Please try again later.')

    } finally {
      setLoader(false)
    }

  }




  useEffect(() => {

    fetchMovies(search);


  }, [search])


  return (
    <main>
      <div className="pattern"></div>

      <header className="wrapper">

        <img src="/hero-img.png" alt="" />

        <h1>Find <span className="text-gradient">Movies</span> You'll Love Without the Hassle</h1>

        <Search search={search} setSearch={setSearch} />

      </header>

      <section className="tranding_section">
        <Trandings number={1} poster={"/No-Poster.png"} />
        <Trandings number={2} poster={"/No-Poster.png"} />
        <Trandings number={3} poster={"/No-Poster.png"} />
        <Trandings number={4} poster={"/No-Poster.png"} />
        <Trandings number={5} poster={"/No-Poster.png"} />
      </section>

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
