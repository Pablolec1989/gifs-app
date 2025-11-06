import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GifSideMenuComponent } from "../../components/gif-side-menu/gif-side-menu.component";

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    GifSideMenuComponent
],
  templateUrl: './dashboard-page.component.html',
})
export default class DashboardPageComponent {

}
