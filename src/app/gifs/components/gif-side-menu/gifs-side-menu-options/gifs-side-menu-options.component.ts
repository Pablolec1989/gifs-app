import { Component, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { GifService } from 'src/app/gifs/services/gifs.service';

interface MenuOption{
  icon: string;
  label: string;
  subLabel: string;
  route: string;
}

@Component({
  selector: 'gifs-side-menu-options',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './gifs-side-menu-options.component.html',
})
export class GifsSideMenuOptionsComponent {

  menuOptions: MenuOption[] =
    [{
    icon: 'fa-solid fa-chart-line',
    label: 'Trending',
    subLabel: 'Gifs Populares',
    route: '/dashboard/trending',
  },
  {
    icon: 'fa-solid fa-magnyfing-glass',
    label: 'Buscador',
    subLabel: 'Buscar Gifs',
    route: '/dashboard/search',
  }];

  gifService = inject(GifService);




}
