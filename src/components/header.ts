type Theme = 'light' | 'dark';

const THEME_KEY = 'theme';

const getInitialTheme = (): Theme => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Storage unavailable (private mode, blocked site data); fall through.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
};

const applyTheme = (theme: Theme, toggle: HTMLButtonElement) => {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === 'dark';
  // The label names the mode the button switches to.
  toggle.textContent = isDark ? '☀ Light' : '☾ Dark';
  toggle.setAttribute('aria-pressed', String(isDark));
  toggle.setAttribute(
    'aria-label',
    isDark ? 'Switch to light mode' : 'Switch to dark mode',
  );
};

export const Header = () => {
  const header = document.createElement('header');
  header.id = 'header';

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.classList.add('theme-toggle');

  let theme = getInitialTheme();
  applyTheme(theme, toggle);

  toggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme, toggle);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore; the theme still applies for this visit.
    }
  });
  header.appendChild(toggle);

  const title = document.createElement('h1');
  title.innerText = 'Austin Fantasy & Science Fiction (Book) Club';
  header.appendChild(title);

  return header;
};
