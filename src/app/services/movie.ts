import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const OMDB_API_KEY = '3647b20e';
const OMDB_BASE_URL = 'https://www.omdbapi.com/';
const WATCHLIST_URL = 'http://localhost:3000/watchlist';

@Injectable({
  providedIn: 'root'
})
export class Movie {
  private http = inject(HttpClient);

  searchMovies(title: string): Observable<any> {
    return this.http.get(OMDB_BASE_URL, {
      params: { apikey: OMDB_API_KEY, s: title }
    });
  }

  getMovieDetails(imdbID: string): Observable<any> {
    return this.http.get(OMDB_BASE_URL, {
      params: { apikey: OMDB_API_KEY, i: imdbID }
    });
  }

  addToWatchlist(movie: any): Observable<any> {
  const watchlistItem = { ...movie, id: movie.imdbID };
  return this.http.post(WATCHLIST_URL, watchlistItem);
  }

  getWatchlist(): Observable<any> {
  return this.http.get(WATCHLIST_URL);
  }

  removeFromWatchlist(id: string): Observable<any> {
  return this.http.delete(`${WATCHLIST_URL}/${id}`);
  }

  toggleWatched(movie: any): Observable<any> {
  const updated = { ...movie, watched: !movie.watched };
  return this.http.put(`${WATCHLIST_URL}/${movie.id}`, updated);
  }
}
