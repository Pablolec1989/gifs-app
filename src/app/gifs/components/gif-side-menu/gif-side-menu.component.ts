import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { GifsSideMenuHeaderComponent } from "./gifs-side-menu-header/gifs-side-menu-header.component";
import { GifsSideMenuOptionsComponent } from "./gifs-side-menu-options/gifs-side-menu-options.component";

@Component({
  selector: 'gif-side-menu',
  standalone: true,
  imports: [
    CommonModule,
    GifsSideMenuHeaderComponent,
    GifsSideMenuOptionsComponent
],
  templateUrl: './gif-side-menu.component.html',
})
export class GifSideMenuComponent { }
