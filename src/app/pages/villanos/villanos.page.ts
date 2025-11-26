import { Component, OnInit } from '@angular/core';
import { CharactersService, Character } from '../../services/characters';
import { ModalController } from '@ionic/angular';
import { DetallePage } from '../detalle/detalle.page';
import { FavoritesService } from '../../services/favorites';
import type { InfiniteScrollCustomEvent } from '@ionic/angular';
import { ThemeService } from '../../services/theme';

@Component({
  selector: 'app-villanos',
  templateUrl: './villanos.page.html',
  styleUrls: ['./villanos.page.scss'],
  standalone: false
})
export class VillanosPage implements OnInit {

  villanos: Character[] = [];

  filteredVillains: Character[] = [];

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
    this.loadMoreVillains();
  }

  toggleTheme() {
    this.themeService.toggleTheme();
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

  async loadFavs() {
    for (const v of this.filteredVillains) {
      this.isFavMap[v.id] = await this.favoritesService.isFavorite(v.id);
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

  loadMoreVillains(event?: InfiniteScrollCustomEvent) {
    this.charactersService.getVillainsPage().subscribe(data => {

      this.villanos = [...this.villanos, ...data];

      this.applyFilters();

      this.loadFavs();

      if (event) event.target.complete();

      if (data.length < 4 && event) {
        event.target.disabled = true;
      }
    });
  }

  private applyFilters() {
    let result = [...this.villanos];

    const term = this.searchTerm.toLowerCase().trim();

    if (term !== '') {
      result = result.filter(v =>
        v.name.toLowerCase().includes(term) ||
        (v.alias && v.alias.some(a => a.toLowerCase().includes(term))) ||
        (v.powers && v.powers.some(p => p.toLowerCase().includes(term)))
      );
    }

    if (this.universeFilter !== 'all') {
      const uni = this.universeFilter.toLowerCase();
      result = result.filter(v =>
        v.universe.toLowerCase() === uni
      );
    }

    if (this.powerFilter !== 'all') {
      const pFilter = this.powerFilter.toLowerCase();
      result = result.filter(v =>
        v.powers && v.powers.some(p => p.toLowerCase().includes(pFilter))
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

    this.filteredVillains = result;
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