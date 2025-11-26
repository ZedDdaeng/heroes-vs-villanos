import { Component, OnInit } from '@angular/core';
import { FavoritesService } from '../../services/favorites';
import { CharactersService, Character } from '../../services/characters';
import { ModalController } from '@ionic/angular';
import { DetallePage } from '../detalle/detalle.page';

@Component({
  selector: 'app-favoritos',
  templateUrl: './favoritos.page.html',
  styleUrls: ['./favoritos.page.scss'],
  standalone: false
})
export class FavoritosPage implements OnInit {

  favoritos: Character[] = [];

  constructor(
    private favService: FavoritesService,
    private charactersService: CharactersService,
    private modalCtrl: ModalController
  ) {}

  ngOnInit() {
    this.loadFavorites();
  }

  ionViewWillEnter() {
    this.loadFavorites();
  }

  async loadFavorites() {
    const ids = await this.favService.getFavorites();
    this.charactersService.getCharacters().subscribe(all => {
      this.favoritos = all.filter(c => ids.includes(c.id));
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