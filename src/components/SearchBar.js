function SearchBar({ onSearch }) {
  return (
    <input
      className="search"
      placeholder="Search memories..."
      onChange={e => onSearch(e.target.value)}
    />
  );
}

export default SearchBar;
