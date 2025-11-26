import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Character {
  id: number;
  name: string;
  type: 'hero' | 'villain';
  description: string;
  image: string;
  powers: string[];
  alias: string[];
  universe: string;
  weaknesses: string[];
  firstAppearance: string;
  stats: {
    strength: number;
    speed: number;
    intelligence: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class CharactersService {

  private dataPath = 'assets/data/characters.json';

  constructor(private http: HttpClient) {}

  private pageSize = 6;
  private heroesPage = 0;
  private villainsPage = 0;

  getCharacters(): Observable<Character[]> {
    return this.http.get<Character[]>(this.dataPath);
  }

  searchCharacters(query: string): Observable<Character[]> {
    const cleanQuery = query.toLowerCase();

    return this.getCharacters().pipe(
      map(chars =>
        chars.filter(c =>
          c.name.toLowerCase().includes(cleanQuery) ||
          (Array.isArray(c.alias) && c.alias.some(a => a.toLowerCase().includes(cleanQuery))) ||
          (c.description && c.description.toLowerCase().includes(cleanQuery))
        )
      )
    );
  }

  getHeroes(): Observable<Character[]> {
    return this.getCharacters().pipe(
      map(chars => chars.filter(c => c.type === 'hero'))
    );
  }

  getVillains(): Observable<Character[]> {
    return this.getCharacters().pipe(
      map(chars => chars.filter(c => c.type === 'villain'))
    );
  }

  getById(id: number): Observable<Character | undefined> {
    return this.getCharacters().pipe(
      map(chars => chars.find(c => c.id === id))
    );
  }

  getHeroesPage(): Observable<Character[]> {
    return this.getHeroes().pipe(
      map(heroes => {
        const start = this.heroesPage * this.pageSize;
        const end = start + this.pageSize;
        this.heroesPage++;
        return heroes.slice(start, end);
      })
    );
  }

  getVillainsPage(): Observable<Character[]> {
    return this.getVillains().pipe(
      map(villains => {
        const start = this.villainsPage * this.pageSize;
        const end = start + this.pageSize;
        this.villainsPage++;
        return villains.slice(start, end);
      })
    );
  }

  resetPagination() {
    this.heroesPage = 0;
    this.villainsPage = 0;
  }
}