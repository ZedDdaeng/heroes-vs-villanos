import { Component } from '@angular/core';
import { CharactersService, Character } from '../../services/characters';
import { DetallePage } from '../detalle/detalle.page';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
  standalone: false
})
export class SearchPage {

  query = '';
  results: Character[] = [];
  loading = false;

  constructor(private charactersService: CharactersService, private modalCtrl: ModalController) {}

  onSearchChange(event: any) {
    const value = event.detail.value;

    this.query = value;

    if (!value || value.trim() === '') {
      this.results = [];
      return;
    }

    this.loading = true;

    this.charactersService.searchCharacters(value).subscribe(res => {
      this.results = res;
      this.loading = false;
    });
  }

  async openDetail(id: number) {
    const modal = await this.modalCtrl.create({
      component: DetallePage,
      componentProps: { id }
    });

    await modal.present();
  }
}