import type { Gif } from '../interfaces/gif.interface';
import type { GiphyItem } from '../interfaces/giphy.interfaces';


export class GifMapper {

  //Convierte un objeto GiphyItem a un objeto Gif
  static mapGiphyItemToGif (giphyItem: GiphyItem) : Gif {
    return {
      id: giphyItem.id,
      title: giphyItem.title,
      url: giphyItem.images.original.url,
    }
  }

  /*Convierte un array de objetos giphyItems a un
  array de objetos Gif bajo el criterio definido en el mapeo de
  mapGiphyItemToGif*/
  static mapGiphyItemsToGifArray(giphyItems: GiphyItem[]) : Gif[] {
    return giphyItems.map(this.mapGiphyItemToGif)
  }
}