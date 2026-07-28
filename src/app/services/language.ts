import { Injectable, signal } from '@angular/core';

export type Lang = 'en' | 'ka';

const TRANSLATIONS: Record<Lang, Record<string, string>> = {
  en: {
    searchPlaceholder: 'Search for a movie...',
    searchButton: 'Search',
    addToWatchlist: 'Add to Watchlist',
    navSearch: 'Movie Search',
    navMyWatchlist: 'My Watchlist',
    markAsWatched: 'Mark as Watched',
    watched: '✓ Watched',
    remove: 'Remove',
    emptyWatchlist: 'Your watchlist is empty.',
  },
  ka: {
    searchPlaceholder: 'მოძებნეთ ფილმი...',
    searchButton: 'ძებნა',
    addToWatchlist: 'ფილმის დამატება',
    navSearch: 'ფილმის ძებნა',
    navMyWatchlist: 'ჩემი ფილმები',
    markAsWatched: 'ფილმი უკვე ვნახე',
    watched: '✓ ნანახია',
    remove: 'წაშლა',
    emptyWatchlist: 'თქვენი ფილმების კრებული ცარიელია.',
  }
};

@Injectable({
  providedIn: 'root'
})
export class Language {
  currentLang = signal<Lang>('en');

  toggleLang(): void {
    this.currentLang.update(lang => (lang === 'en' ? 'ka' : 'en'));
  }

  t(key: string): string {
    return TRANSLATIONS[this.currentLang()][key] ?? key;
  }
}