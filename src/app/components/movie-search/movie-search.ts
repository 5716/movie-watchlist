import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { Movie } from '../../services/movie';
import { Language } from '../../services/language';

@Component({
  selector: 'app-movie-search',
  imports: [FormsModule, NzInputModule, NzButtonModule, NzCardModule, NzIconModule],
  templateUrl: './movie-search.html',
  styleUrl: './movie-search.css',
})
export class MovieSearch {
  private movieService = inject(Movie);
  protected lang = inject(Language);

  searchTerm = '';
  results = signal<any[]>([]);

  onSearch(): void {
    if (!this.searchTerm.trim()) return;

    this.movieService.searchMovies(this.searchTerm).subscribe({
      next: (response) => {
        const basicResults = response.Search ?? [];
        this.results.set(basicResults);
        this.loadDetailsForAll(basicResults);
      },
      error: (err) => console.error('Search failed', err)
    });
  }

  private loadDetailsForAll(movies: any[]): void {
    for (const movie of movies) {
      this.movieService.getMovieDetails(movie.imdbID).subscribe({
        next: (details) => {
          this.results.update(current =>
            current.map(m => m.imdbID === movie.imdbID ? { ...m, ...details } : m)
          );
        },
        error: (err) => console.error('Details fetch failed', err)
      });
    }
  }

  onAddToWatchlist(movie: any): void {
    this.movieService.addToWatchlist(movie).subscribe({
      next: () => {
        console.log('Added to watchlist:', movie.Title);
      },
      error: (err) => console.error('Add to watchlist failed', err)
    });
  }
}