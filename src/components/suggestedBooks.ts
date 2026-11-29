import { CollapsibleHeading } from './collapsibleHeading';
import { applySearch } from './searchInput';
import { SuggestedBooks as suggestedBooksByDate } from '../assets/suggestedBooks';

type SortKeyType = 'date' | 'title' | 'author' | 'suggestor';
const sortKeys: SortKeyType[] = ['date', 'title', 'author', 'suggestor'];

type FlatSuggestion = {
  date: string;
  time: number;
  title: string;
  author: string;
  suggestor: string;
  goodreads: string;
  selected: boolean;
};

// Dates are stored as M/D/YYYY.
const parseDate = (date: string) => {
  const [month, day, year] = date.split('/').map(Number);
  return new Date(year, month - 1, day).getTime();
};

// Sort authors by last name, skipping suffixes like "Jr.".
const suffixes = new Set(['jr', 'jr.', 'sr', 'sr.', 'ii', 'iii', 'iv']);
const authorSortKey = (author: string) => {
  const parts = author.trim().split(/\s+/);
  while (
    parts.length > 1 &&
    suffixes.has(parts[parts.length - 1].toLowerCase())
  ) {
    parts.pop();
  }
  const last = parts.pop() ?? '';
  return `${last} ${parts.join(' ')}`;
};

const flatten = (): FlatSuggestion[] =>
  suggestedBooksByDate.flatMap(({ date, books }) =>
    books.map(({ title, author, suggestor, goodreads, selected }) => ({
      date,
      time: parseDate(date),
      title,
      author,
      suggestor,
      goodreads,
      selected: Boolean(selected),
    })),
  );

const compare = (a: FlatSuggestion, b: FlatSuggestion, key: SortKeyType) => {
  switch (key) {
    case 'date':
      return a.time - b.time;
    case 'author':
      return authorSortKey(a.author).localeCompare(authorSortKey(b.author));
    default:
      return a[key].localeCompare(b[key]);
  }
};

const renderRow = (book: FlatSuggestion) => {
  const row = document.createElement('div');
  row.classList.add('suggested-item');
  if (book.selected) row.classList.add('selected');
  row.setAttribute(
    'book-data',
    `${book.author} - ${book.title} - ${book.date} - ${book.suggestor}`,
  );
  applySearch(row);

  const dateEle = document.createElement('div');
  dateEle.classList.add('suggested-date');
  dateEle.textContent = book.date;
  row.appendChild(dateEle);

  const titleEle = document.createElement('div');
  titleEle.classList.add('suggested-title');
  const link = document.createElement('a');
  link.href = book.goodreads;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = book.title;
  titleEle.appendChild(link);
  if (book.selected) {
    const badge = document.createElement('span');
    badge.classList.add('suggested-badge');
    badge.textContent = 'Selected';
    titleEle.appendChild(badge);
  }
  row.appendChild(titleEle);

  const authorEle = document.createElement('div');
  authorEle.classList.add('suggested-author');
  authorEle.textContent = book.author;
  row.appendChild(authorEle);

  const suggestorEle = document.createElement('div');
  suggestorEle.classList.add('suggested-suggestor');
  suggestorEle.textContent = book.suggestor;
  row.appendChild(suggestorEle);

  return row;
};

export const SuggestedBooks = () => {
  const container = document.createElement('section');
  container.classList.add('books-container', 'suggested-container');

  container.appendChild(CollapsibleHeading(container, 'Suggested Books'));

  const list = document.createElement('div');
  list.classList.add('suggested-list');

  const books = flatten();
  // Default: newest first, matching the data file's order.
  let activeKey: SortKeyType = 'date';
  let ascending = false;

  const render = () => {
    const sorted = [...books].sort((a, b) => {
      const result = compare(a, b, activeKey);
      return ascending ? result : -result;
    });
    list.replaceChildren(...sorted.map(renderRow));
  };

  const sortBar = document.createElement('div');
  sortBar.classList.add('sort-buttons');
  const updateLabels = () => {
    sortBar.querySelectorAll('button').forEach((b, i) => {
      const key = sortKeys[i];
      b.textContent = `Sort by ${key}${key === activeKey ? (ascending ? ' ▲' : ' ▼') : ''}`;
    });
  };
  sortKeys.forEach((key) => {
    const button = document.createElement('button');
    button.addEventListener('click', () => {
      ascending = activeKey === key ? !ascending : true;
      activeKey = key;
      updateLabels();
      render();
    });
    sortBar.appendChild(button);
  });
  updateLabels();

  container.appendChild(sortBar);
  container.appendChild(list);
  render();

  return container;
};
