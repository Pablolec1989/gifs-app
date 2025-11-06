import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'gifs-side-menu-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gifs-side-menu-header.component.html',
})
export class GifsSideMenuHeaderComponent 
{
  envs = environment;

}
