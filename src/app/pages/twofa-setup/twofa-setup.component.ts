import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TotpService } from '../../services/totp.service';
import { QrComponent } from '../../components/qr/qr.component';
import { BrowserStorageService } from '../../services/browser-storage.service';

@Component({
  standalone: true,
  selector: 'app-twofa-setup',
  imports: [CommonModule, FormsModule, QrComponent],
  template: `
    <section>
      <h2>Set up 2FA</h2>
      <p>Scan this QR code in Google or Microsoft Authenticator.</p>
      <app-qr [value]="otpauthUrl"></app-qr>

      <details>
        <summary>Can't scan the QR?</summary>
        <p>Manual key: <code>{{ secret }}</code></p>
        <p>Issuer: <code>{{ issuer }}</code> | Account: <code>{{ userLabel }}</code></p>
      </details>

      <form (ngSubmit)="confirm()" #f="ngForm" style="margin-top:1rem;">
        <label>6-digit code<br>
          <input name="code" [(ngModel)]="code" autocomplete="one-time-code" inputmode="numeric" maxlength="6" required>
        </label>
        <br>
        <button type="submit" [disabled]="!code">Verify & Continue</button>
        <button type="button" (click)="regenerate()" style="margin-left:.5rem;">Regenerate secret</button>
      </form>

      <p *ngIf="error" style="color:crimson;">{{ error }}</p>
    </section>
  `,
})
export class TwofaSetupComponent implements OnInit {
  issuer = 'Ng2FA-PWA';
  userLabel = 'user@example.com';
  secret = '';
  otpauthUrl = '';
  code = '';
  error = '';

  constructor(
    private totp: TotpService,
    private router: Router,
    private storage: BrowserStorageService
  ) {}

  ngOnInit(): void {
    this.secret = this.totp.generateSecret();
    this.storage.set('totp_secret', this.secret);   // safe on SSR: no-op
    this.updateUri();
  }

  updateUri() {
    this.otpauthUrl = this.totp.keyUri(this.userLabel, this.issuer, this.secret);
  }

  regenerate() {
    this.secret = this.totp.generateSecret();
    this.storage.set('totp_secret', this.secret);
    this.updateUri();
    this.error = '';
    this.code = '';
  }

  confirm() {
    const ok = this.totp.verify(this.code, this.secret);
    if (ok) {
      this.error = '';
      this.router.navigate(['/home']);
    } else {
      this.error = 'Code did not verify. Please try again.';
    }
  }
}
