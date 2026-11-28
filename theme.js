const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const themeColor = document.querySelector('meta[name="theme-color"]');
const lightThemeColor = themeColor.content;
const darkThemeColor = '#262629';
const themeKey = 'site-theme';
let savedTheme;
let themeToggle;

function applyTheme() {
  const theme = savedTheme ?? (systemTheme.matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme;
  themeColor.content = theme === 'dark' ? darkThemeColor : lightThemeColor;
  themeToggle?.setAttribute('aria-pressed', String(theme === 'dark'));
}

function restoreTheme() {
  try {
    const storedTheme = localStorage.getItem(themeKey);
    savedTheme = storedTheme === 'light' || storedTheme === 'dark' ? storedTheme : undefined;
  } catch {
    // The current or system preference still works when storage is unavailable.
  }
  applyTheme();
}

restoreTheme();
systemTheme.addEventListener('change', applyTheme);
window.addEventListener('pageshow', (event) => {
  if (event.persisted) restoreTheme();
});

document.addEventListener('DOMContentLoaded', () => {
  themeToggle = document.querySelector('.theme-toggle');
  if (!themeToggle) return;

  applyTheme();
  themeToggle.hidden = false;
  themeToggle.addEventListener('click', () => {
    savedTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme();

    try {
      localStorage.setItem(themeKey, savedTheme);
    } catch {
      // The theme remains active on this page even without storage.
    }
  });
});
