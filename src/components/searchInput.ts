// Rows that the search box filters. Each one carries a `book-data` attribute
// holding the text to match against.
const searchableSelector = '.book-item, .suggested-item';

let currentQuery = '';

// Hide or show a single row based on the current search query. Exported so
// components that re-render their rows (e.g. when sorting) can reapply it.
export const applySearch = (row: Element) => {
  const bookData = row.getAttribute('book-data') ?? '';
  row.classList.toggle(
    'hidden',
    !bookData.toLowerCase().includes(currentQuery.toLowerCase()),
  );
};

const searchBooks = (query: string) => {
  currentQuery = query;
  document.querySelectorAll(searchableSelector).forEach(applySearch);
};

export const SearchInput = () => {
  const searchContainer = document.createElement('div');
  searchContainer.classList.add('search-container');

  const input = document.createElement('input');
  input.setAttribute('type', 'text');
  input.setAttribute('placeholder', 'Search books...');
  searchContainer.appendChild(input);
  input.addEventListener('input', (e) =>
    searchBooks((e.target as HTMLInputElement).value),
  );

  return searchContainer;
};
