export default function SearchBar({ value, onChange, onClear, totalCount, filteredCount }) {
  return (
    <div className="search-bar">
      <label htmlFor="directory-search" className="sr-only">
        Search users by name, username, email, company, or city
      </label>
      <div className="search-bar__input-wrap">
        <span className="search-bar__icon" aria-hidden="true">
          &#128269;
        </span>
        <input
          id="directory-search"
          type="search"
          className="search-bar__input"
          placeholder="Search by name, email, username, company, or city..."
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        {value && (
          <button
            type="button"
            className="search-bar__clear"
            onClick={onClear}
            aria-label="Clear search"
          >
            Clear
          </button>
        )}
      </div>
      <p className="search-bar__count" aria-live="polite">
        Showing <strong>{filteredCount}</strong> of <strong>{totalCount}</strong>{' '}
        {totalCount === 1 ? 'member' : 'members'}
      </p>
    </div>
  );
}

