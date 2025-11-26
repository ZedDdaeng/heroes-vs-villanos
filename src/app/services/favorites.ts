import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {

  private key = 'favorites';

  async getFavorites(): Promise<number[]> {
    const { value } = await Preferences.get({ key: this.key });
    return value ? JSON.parse(value) : [];
  }

  async saveFavorites(favs: number[]): Promise<void> {
    await Preferences.set({
      key: this.key,
      value: JSON.stringify(favs)
    });
  }

  async toggleFavorite(id: number): Promise<boolean> {
    const favs = await this.getFavorites();
    if (favs.includes(id)) {
      const updated = favs.filter(f => f !== id);
      await this.saveFavorites(updated);
      return false;
    } else {
      favs.push(id);
      await this.saveFavorites(favs);
      return true;
    }
  }

  async isFavorite(id: number): Promise<boolean> {
    const favs = await this.getFavorites();
    return favs.includes(id);
  }
}