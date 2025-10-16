const API_KEY = '3ad831921b43f7c61722fa9d5b279dab';
const BASE_URL = 'https://api.themoviedb.org/3';

export async function searchMovies(query = '') {
  // Prevent call without a valid query
  if (!query.trim()) {
    console.warn('searchMovies called without query');
    return [];
  }

  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
  );
  const data = await response.json();
  return data.results || [];
}

export async function getCast(movieId) {
  if (!movieId) return [];
  const response = await fetch(`${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}`);
  const data = await response.json();
  return data.cast ? data.cast.slice(0, 3).map(actor => actor.name) : [];
}

export async function getMovieDetails(movieId) {
  if (!movieId) return {};
  const response = await fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`);
  return response.json();
}
