import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { CharactersService, Character } from '../../services/characters';
import { FavoritesService } from '../../services/favorites';
import { Share } from '@capacitor/share';

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.page.html',
  styleUrls: ['./detalle.page.scss'],
  standalone: false
})
export class DetallePage implements OnInit {

  id!: number;
  character?: Character;
  isFavorite = false;

  constructor(
    private modalCtrl: ModalController,
    private charactersService: CharactersService,
    private favoritesService: FavoritesService
  ) {}

  ngOnInit() {
    this.charactersService.getById(this.id).subscribe(data => {
      if (data) {
        this.character = data;
        this.loadFav();
      }
    });
  }

  async loadFav() {
    if (!this.character) return;
    this.isFavorite = await this.favoritesService.isFavorite(this.character.id);
  }

  async toggleFav() {
    if (!this.character) return;
    const fav = await this.favoritesService.toggleFavorite(this.character.id);
    this.isFavorite = fav;
  }

  async shareCharacter() {
    if (!this.character) return;

    await Share.share({
      title: this.character.name,
      text: `${this.character.name} - ${this.character.description}`,
      url: this.character.image,
      dialogTitle: 'Compartir personaje'
    });
  }

  close() {
    this.modalCtrl.dismiss();
  }
}