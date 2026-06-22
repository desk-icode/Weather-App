import "./SearchBar.css";

function SearchBar({
  city,
  setCity,
  searchWeather,
}) {
  return (
    <div className="search">
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) =>
          setCity(e.target.value)
        }
      />

      <button onClick={searchWeather}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;