import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TotpService } from '../../services/totp.service';
import { BrowserStorageService } from '../../services/browser-storage.service';

@Component({
  standalone: true,
  selector: 'app-twofa-verify',
  imports: [CommonModule, FormsModule],
  template: `
    <section>
      <h2>Enter your 2FA code</h2>
      <form (ngSubmit)="verify()" #f="ngForm">
        <label>6-digit code<br>
          <input name="code" [(ngModel)]="code" autocomplete="one-time-code" inputmode="numeric" maxlength="6" required>
        </label>
        <br>
        <button type="submit" [disabled]="!code">Verify</button>
      </form>
      <p *ngIf="error" style="color:crimson;">{{ error }}</p>
      <p><a (click)="goSetup()" style="cursor:pointer;">Set up 2FA again</a></p>
    </section>
  `,
})
export class TwofaVerifyComponent {
  code = '';
  error = '';

  constructor(
    private totp: TotpService,
    private router: Router,
    private storage: BrowserStorageService
  ) {}

  verify() {
    const secret = this.storage.get('totp_secret') || '';
    if (!secret) {
      this.error = 'No TOTP secret found. Please set up 2FA again.';
      return;
    }
    const ok = this.totp.verify(this.code, secret);
    if (ok) {
      this.error = '';
      this.router.navigate(['/home']);
    } else {
      this.error = 'Incorrect code. Try again.';
    }
  }

  goSetup() {
    this.router.navigate(['/2fa-setup']);
  }
}
