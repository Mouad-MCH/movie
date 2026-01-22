

const MovieCard = ({ el : { title, release_date, poster_path, vote_average, original_language } }) => {

  return (
    <li className="movie-card">

      <img src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}`: "/No-Poster.png"} alt={title} />

      <div className="content">
        <h2 className="text-white">{title}</h2>

        <div className="info">

          <div className="rating">
            <img src="/star.svg" alt="star" />
            <p className="text-white font-extrabold">{vote_average ? vote_average.toFixed(1) : 'N/A'}</p>
          </div>

          <span className="">•</span>
          <p>{ original_language.toUpperCase() }</p>

          <span className="">•</span>
          <p>{ release_date ? release_date.slice(0,4) : 'N/A' }</p>


        </div>

      </div>

    </li>
  )
}

export default MovieCard
