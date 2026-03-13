import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  styleUrl: './app.component.css',
  standalone: true,
  template: `
    <nav>
      <a routerLink="/">Home</a>
      |
      <a routerLink="/login">Login</a>
    </nav>
    <router-outlet />
  `,
  imports: [RouterOutlet, RouterLink],
})
export class AppComponent {
  title = 'linkedin-clone';
}
