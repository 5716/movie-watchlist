import { Routes } from '@angular/router';
import { MovieSearch } from './components/movie-search/movie-search';
import { MyWatchlist } from './components/my-watchlist/my-watchlist';

export const routes: Routes = [
  { path: '', component: MovieSearch },
  { path: 'my-watchlist', component: MyWatchlist },
];