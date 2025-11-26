import { Component, OnInit } from '@angular/core';
import { CharactersService, Character } from '../../services/characters';
import { ModalController } from '@ionic/angular';
import { DetallePage } from '../detalle/detalle.page';
import { FavoritesService } from '../../services/favorites';
import type { InfiniteScrollCustomEvent } from '@ionic/angular';
import { ThemeService } from '../../services/theme';

@Component({
  selector: 'app-heroes',
  templateUrl: './heroes.page.html',
  styleUrls: ['./heroes.page.scss'],
  standalone: false
})
export class HeroesPage implements OnInit {

  heroes: Character[] = [];

  allHeroes: Character[] = [];

  searchTerm: string = '';

  universeFilter: 'all' | 'marvel' | 'dc' = 'all';
  powerFilter: string = 'all';

  sortOption: 'name-asc' | 'name-desc' | 'power-desc' = 'name-asc';

  isFavMap: { [key: number]: boolean } = {};

  filtersOpen = false;

  constructor(
    private charactersService: CharactersService,
    private modalCtrl: ModalController,
    private favoritesService: FavoritesService,
    public themeService: ThemeService
  ) {}

  ngOnInit() {
    this.loadMoreHeroes();
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  async loadFavs() {
    for (const hero of this.heroes) {
      this.isFavMap[hero.id] = await this.favoritesService.isFavorite(hero.id);
    }
  }

  async toggleFav(event: Event, id: number) {
    event.stopPropagation();
    const result = await this.favoritesService.toggleFavorite(id);
    this.isFavMap[id] = result;
  }

  async openDetail(id: number) {
    const modal = await this.modalCtrl.create({
      component: DetallePage,
      componentProps: { id }
    });

    await modal.present();
  }

  loadMoreHeroes(event?: InfiniteScrollCustomEvent) {
    this.charactersService.getHeroesPage().subscribe(data => {

      this.allHeroes = [...this.allHeroes, ...data];

      this.applyFilters();

      this.loadFavs();

      if (event) event.target.complete();

      if (data.length < 4 && event) {
        event.target.disabled = true;
      }
    });
  }

  onSearchChange() {
    this.applyFilters();
  }

  onFiltersChange() {
    this.applyFilters();
  }

  setUniverse(u: string) {
    this.universeFilter = u as any;
    this.applyFilters();
  }

  setPower(p: string) {
    this.powerFilter = p;
    this.applyFilters();
  }

  setSort(s: string) {
    this.sortOption = s as any;
    this.applyFilters();
  }

  private applyFilters() {
    let result = [...this.allHeroes];

    const term = this.searchTerm.toLowerCase().trim();

    if (term !== '') {
      result = result.filter(hero =>
        hero.name.toLowerCase().includes(term) ||
        (hero.alias && hero.alias.some(a => a.toLowerCase().includes(term))) ||
        (hero.powers && hero.powers.some(p => p.toLowerCase().includes(term)))
      );
    }

    if (this.universeFilter !== 'all') {
      const uni = this.universeFilter.toLowerCase();
      result = result.filter(hero =>
        hero.universe.toLowerCase() === uni
      );
    }

    if (this.powerFilter !== 'all') {
      const pFilter = this.powerFilter.toLowerCase();
      result = result.filter(hero =>
        hero.powers && hero.powers.some(p => p.toLowerCase().includes(pFilter))
      );
    }

    switch (this.sortOption) {
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'power-desc':
        result.sort((a, b) => this.getPowerRating(b) - this.getPowerRating(a));
        break;
    }

    this.heroes = result;
  }

  toggleFilters() {
    this.filtersOpen = !this.filtersOpen;
  }

  applyFilter(type: string, value: string) {
    if (type === 'universe') this.universeFilter = value as any;
    if (type === 'power') this.powerFilter = value;
    if (type === 'sort') this.sortOption = value as any;

    this.applyFilters();

    this.filtersOpen = false;
  }

  private getPowerRating(c: Character): number {
    if (!c.stats) return 0;
    return (c.stats.strength || 0) +
           (c.stats.speed || 0) +
           (c.stats.intelligence || 0);
  }
}