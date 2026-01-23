import { useState, useEffect } from "react";
import Search from "./Components/Search";
import MovieCard from "./Components/MovieCard";
import Spinner from "./Components/Spinner";


let API_Key= import.meta.env.API_KEY || "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlOGM5NzE4Zjc1Zjg4NGIxNWQ0ZTEzOTQ0MDdlOGE5OCIsIm5iZiI6MTc2ODUyMjI2MS4xMDYsInN1YiI6IjY5Njk4MjE1ZTk1MWM3MjYzOGFmMDM3NiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.oIt24lfTy4wT5TAFbJ6FNANlgnPeTW63_cO89At22HM";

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
  const [loader , setLoader] = useState(false);


  const fetchMovies = async (query = '') => {

    setLoader(true);

    try {

      let url = query 
      ? `${API_BASE}/search/movie?query=${encodeURIComponent(query)}`
      : `${API_BASE}/discover/movie?sort_by=popularity.desc`

      const response = await fetch(url , API_option)
      
      let data = await response.json()
      setMovieList(data.results || [])

      
    }catch(error) {
      console.log(error);

    }finally {
      setLoader(false)
    }

  }

console.log(movieList);



  useEffect(() => {

    fetchMovies(search)
   
  }, [search])


  return (
    <main>
      <div className="pattern"></div>
 
      <header className="wrapper">

         <img src="/hero-img.png" alt="" />

        <h1>Find <span className="text-gradient">Movies</span> You'll Love Without the Hassle</h1>

         <Search search={search} setSearch={setSearch} />
 
      </header>


      <section className="section">
        <h2 className="mb-5">All movies</h2>

        {
          loader ?
          <Spinner />
          : console.log("hello")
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
