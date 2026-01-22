

const Search = ({search, setSearch}) => {
  return (
    <div className="search">
      <img src="/search.svg" alt="" />

      <input type="text" 
      
      placeholder="Search for movie"
      
      onChange={ (e) => setSearch(e.target.value) }
      
      />
    </div>
  )
}

export default Search
