import { Component, signal } from '@angular/core';
import { HomeComponent } from './pages/home/home.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [HomeComponent],
})
export class App {
  protected readonly title = signal('blog-dev');

  protected changeTitle() {
    this.title.set('Teste');
  }
}
