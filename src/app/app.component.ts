import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TinyUrlComponent } from './Presentation/tiny-url/tiny-url.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,TinyUrlComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'UrlManagement';
}
