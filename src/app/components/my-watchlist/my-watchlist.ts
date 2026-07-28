import { Component, OnInit, inject, signal } from '@angular/core';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { Movie } from '../../services/movie';
import { Language } from '../../services/language';

@Component({
  selector: 'app-my-watchlist',
  imports: [NzCardModule, NzButtonModule],
  templateUrl: './my-watchlist.html',
  styleUrl: './my-watchlist.css',
})
export class MyWatchlist implements OnInit {
  private movieService = inject(Movie);
  protected lang = inject(Language);

  watchlist = signal<any[]>([]);

  ngOnInit(): void {
    this.movieService.getWatchlist().subscribe({
      next: (data) => this.watchlist.set(data),
      error: (err) => console.error('Failed to load watchlist', err)
    });
  }

  onRemove(id: string): void {
    this.movieService.removeFromWatchlist(id).subscribe({
      next: () => {
        this.watchlist.update(current => current.filter(movie => movie.id !== id));
      },
      error: (err) => console.error('Failed to remove movie', err)
    });
  }

  onToggleWatched(movie: any): void {
  this.movieService.toggleWatched(movie).subscribe({
    next: (updatedMovie) => {
      this.watchlist.update(current =>
        current.map(m => m.id === movie.id ? updatedMovie : m)
      );
    },
    error: (err) => console.error('Failed to update movie', err)
   });
  }
}