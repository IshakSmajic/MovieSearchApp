import { getCast } from './api.js';

export async function renderMovies(movies, container) {
  container.innerHTML = '';

  for (const movie of movies) {
    const cast = await getCast(movie.id);
    const posterUrl = movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : 'placeholder.jpg';

    const card = document.createElement('div');
    card.classList.add('movie-card');
    card.innerHTML = `
      <img src="${posterUrl}" alt="${movie.title}">
      <h3>${movie.title}</h3>
      <p>${movie.overview || 'No description available.'}</p>
      <p><strong>Cast:</strong> ${cast.join(', ')}</p>
      <p><strong>Rating:</strong> ${movie.vote_average}</p>
    `;

    card.addEventListener('click', () => {
      location.hash = `#movie/${movie.id}`;
    });

    container.appendChild(card);
  }
}

export function renderMovieDetails(movie, cast, container) {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'placeholder.jpg';

  container.innerHTML = `
    <img src="${posterUrl}" alt="${movie.title}">
    <h2>${movie.title}</h2>
    <p>${movie.overview || 'No description available.'}</p>
    <p><strong>Cast:</strong> ${cast.join(', ')}</p>
    <p><strong>Rating:</strong> ${movie.vote_average}</p>
    <button id="backBtn">Back</button>
  `;

  document.getElementById('backBtn').addEventListener('click', () => {
    location.hash = '#home';
  });
}
