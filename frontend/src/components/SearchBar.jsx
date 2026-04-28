const SearchBar = ({ query, onChange }) => (
  <input
    className="search-input"
    value={query}
    onChange={(e) => onChange(e.target.value)}
    placeholder="Search songs, artists, album"
  />
);

export default SearchBar;
