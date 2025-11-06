import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '@environments/environment';
import type { GiphyResponse } from '../interfaces/giphy.interfaces';
import type { Gif } from '../interfaces/gif.interface';
import { GifMapper } from '../mapper/gif.mapper';
import { map, tap } from 'rxjs';

//Funcion auxiliar para cargar los gifs del local storage
const GIF_KEY = 'history';
const loadFromLocalStorage = () => {
  const gifsFromLocalStorage = localStorage.getItem(GIF_KEY) ?? '{}';
  const gifs = JSON.parse(gifsFromLocalStorage)
  return gifs;
}

@Injectable({providedIn: 'root'})
export class GifService {

  private httpClient = inject(HttpClient)

  trendingGifs = signal<Gif[]>([]);
  trendingGifsLoading = signal(true);

  searchHistory = signal<Record<string, Gif[]>>(loadFromLocalStorage())
  searchHistoryKeys = computed(()=> Object.keys(this.searchHistory()));

  constructor() {
    this.loadTrendingGifs();
  }

  //Cargar la data desde la API de Giphy
  loadTrendingGifs() {
    this.httpClient.get<GiphyResponse>(`${environment.giphyUrl}/gifs/trending`,{
      params:{
        api_key: environment.giphyApiKey,
        limit: '20',
      }
    }).subscribe((response) => {
      const gifs = GifMapper.mapGiphyItemsToGifArray(response.data);
      this.trendingGifs.set(gifs);
      this.trendingGifsLoading.set(false);
      console.log(gifs);
    })
  }

  searchGifs(query: string) {
    return this.httpClient.get<GiphyResponse>(`${environment.giphyUrl}/gifs/search`,
      {
        params: {
          api_key: environment.giphyApiKey,
          limit: '20',
          q: query
        }
      })
      .pipe(
        map((response) => GifMapper.mapGiphyItemsToGifArray(response.data)),
      //TODO: crear historial;
        tap(items => {
          this.searchHistory.update((history) => ({
            ...history, [query.toLowerCase()]: items
          }));
        })
      );
  }

  getHistoryGifs(query: string) : Gif[] {
    return this.searchHistory()[query] ?? [];
  }

  //Cuando searchHistory cambie se dispara el efecto
  saveGifsToLocalStorage = effect(() => {
    const history = JSON.stringify(this.searchHistory());
    localStorage.setItem(GIF_KEY, history);
  });





}