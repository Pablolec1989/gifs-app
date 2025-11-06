import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { GifService } from '../../services/gifs.service';
import { GifListComponent } from "../../components/gif-list/gif-list.component";

@Component({
  selector: 'app-gif-history',
  standalone: true,
  imports: [
    CommonModule,
    GifListComponent
],
  templateUrl: './gif-history.component.html',
})
export default class GifHistoryComponent {

  gifService = inject(GifService);

  //Aqui traigo el parametro de la URL
  query = toSignal(
    inject(ActivatedRoute)
      .params.pipe(map((params) => params['query'] ?? ''))
  )

  gifsFromKey = computed(() => {
    return this.gifService.getHistoryGifs(this.query())
  });

}
