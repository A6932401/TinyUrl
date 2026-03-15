import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UrlhomeComponent } from './Presentation/urlhome/urlhome.component';
import { TinyUrlComponent } from './Presentation/tiny-url/tiny-url.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,UrlhomeComponent,TinyUrlComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'UrlManagement';
}
