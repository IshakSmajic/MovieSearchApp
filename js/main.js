import { initRouter } from './router.js';

document.addEventListener('DOMContentLoaded', () => {
  initRouter();

  const searchForm = document.getElementById('searchForm');
  const searchInput = document.getElementById('searchInput');

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
      location.hash = `#search/${query}`;
    }
  });
});
