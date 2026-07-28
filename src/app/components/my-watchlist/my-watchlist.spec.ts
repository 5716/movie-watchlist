import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyWatchlist } from './my-watchlist';

describe('MyWatchlist', () => {
  let component: MyWatchlist;
  let fixture: ComponentFixture<MyWatchlist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyWatchlist],
    }).compileComponents();

    fixture = TestBed.createComponent(MyWatchlist);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
