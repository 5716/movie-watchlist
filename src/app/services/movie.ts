import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

const OMDB_API_KEY = '3647b20e';
const OMDB_BASE_URL = 'https://www.omdbapi.com/';
const WATCHLIST_KEY = 'movie_watchlist';

@Injectable({
  providedIn: 'root',
})
export class Movie {
  private http = inject(HttpClient);

  searchMovies(title: string): Observable<any> {
    return this.http.get(OMDB_BASE_URL, {
      params: { apikey: OMDB_API_KEY, s: title },
    });
  }

  getMovieDetails(imdbID: string): Observable<any> {
    return this.http.get(OMDB_BASE_URL, {
      params: { apikey: OMDB_API_KEY, i: imdbID },
    });
  }

  private read(): any[] {
    try {
      return JSON.parse(localStorage.getItem(WATCHLIST_KEY) ?? '[]');
    } catch {
      return [];
    }
  }

  private write(list: any[]) {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(list));
  }

  addToWatchlist(movie: any): Observable<any> {
    const item = { ...movie, id: movie.imdbID };
    const list = this.read();
    if (!list.some((m) => m.id === item.id)) {
      this.write([...list, item]);
    }
    return of(item);
  }

  getWatchlist(): Observable<any> {
    return of(this.read());
  }

  removeFromWatchlist(id: string): Observable<any> {
    this.write(this.read().filter((m) => m.id !== id));
    return of(null);
  }

  toggleWatched(movie: any): Observable<any> {
    const updated = { ...movie, watched: !movie.watched };
    this.write(this.read().map((m) => (m.id === movie.id ? updated : m)));
    return of(updated);
  }
}
