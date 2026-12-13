import './SearchBar.css'

function SearchBar({ value, onChange, placeholder = 'Search employees...' }) {
  return (
    <div className="search-bar">
      <label className="search-bar-label" htmlFor="global-search">
        Search
      </label>
      <input
        id="global-search"
        type="search"
        className="search-bar-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  )
}

export default SearchBar