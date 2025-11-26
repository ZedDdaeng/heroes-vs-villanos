import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private currentTheme: 'dark' | 'light' = 'dark';

  constructor() {
    this.loadTheme();
  }

  async loadTheme() {
    const saved = await Preferences.get({ key: 'theme' });
    this.currentTheme = (saved.value as any) || 'dark';
    this.applyTheme();
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    Preferences.set({ key: 'theme', value: this.currentTheme });
    this.applyTheme();
  }

  applyTheme() {
    const html = document.documentElement;

    if (this.currentTheme === 'dark') {
      html.classList.add('dark');
      html.classList.remove('light');
    } else {
      html.classList.add('light');
      html.classList.remove('dark');
    }
  }

  getTheme() {
    return this.currentTheme;
  }
}