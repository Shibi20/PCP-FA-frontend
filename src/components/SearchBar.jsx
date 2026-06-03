const SearchBar = ({ value, onChange, onSearch }) => (
  <form className="toolbar" onSubmit={(event) => { event.preventDefault(); onSearch(); }}>
    <input
      data-testid="search-input"
      placeholder="Search tasks"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
    <button data-testid="search-btn" type="submit">Search</button>
  </form>
);

export default SearchBar;
