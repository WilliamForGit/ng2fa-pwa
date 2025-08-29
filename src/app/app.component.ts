import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <main style="max-width: 860px; margin: 2rem auto; padding: 1rem;">
      <h1>Angular PWA + TOTP Demo</h1>
      <router-outlet />
    </main>
  `,
})
export class AppComponent {}
