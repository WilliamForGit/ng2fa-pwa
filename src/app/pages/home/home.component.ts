import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { BrowserStorageService } from '../../services/browser-storage.service';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule],
  template: `
    <section>
      <h2>Welcome 🎉</h2>
      <p>You’re signed in (demo).</p>
      <button (click)="reset2fa()">Reset demo (clear secret)</button>
    </section>
  `,
})
export class HomeComponent {
  constructor(private router: Router, private storage: BrowserStorageService) {}
  reset2fa() {
    this.storage.remove('totp_secret');
    this.router.navigate(['/login']);
  }
}
