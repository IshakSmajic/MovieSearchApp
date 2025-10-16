import { searchMovies, getMovieDetails, getCast } from './api.js';
import { renderMovies, renderMovieDetails } from './render.js';

export function initRouter() {
  window.addEventListener('hashchange', handleRouteChange);
  handleRouteChange(); // initial load
}

async function handleRouteChange() {
  const container = document.getElementById('gallery');
  const hash = location.hash.slice(1);

  // Fade-out before new content loads
  container.classList.add('fade-out');
  await new Promise(resolve => setTimeout(resolve, 150)); // short delay
  container.innerHTML = 'Loading...';

  // HOME or default route
  if (!hash || hash === 'home') {
    const movies = await searchMovies('Inception');
    renderMovies(movies, container);
    applyFade(container);
    return;
  }

  // SEARCH route: #search/query
  if (hash.startsWith('search/')) {
    const query = decodeURIComponent(hash.split('/')[1]);
    if (query) {
      const movies = await searchMovies(query);
      renderMovies(movies, container);
    } else {
      container.innerHTML = 'Enter a search term.';
    }
    applyFade(container);
    return;
  }

  // MOVIE DETAILS route: #movie/id
  if (hash.startsWith('movie/')) {
    const movieId = hash.split('/')[1];
    const movie = await getMovieDetails(movieId);
    const cast = await getCast(movieId);
    renderMovieDetails(movie, cast, container);
    applyFade(container);
  }
}

// Helper to handle fade-in
function applyFade(container) {
  container.classList.remove('fade-out');
  container.classList.add('fade-in');
  setTimeout(() => container.classList.remove('fade-in'), 600);
}
