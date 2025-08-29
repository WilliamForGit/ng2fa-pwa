import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BrowserStorageService } from '../../services/browser-storage.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section>
      <h2>Login</h2>
      <form [formGroup]="form" (ngSubmit)="login()">
        <label>Email<br>
          <input type="email" formControlName="email" autocomplete="username" />
        </label>
        <br />
        <label>Password<br>
          <input type="password" formControlName="password" autocomplete="new-password" />
        </label>
        <br />
        <button type="submit" [disabled]="form.invalid">Login</button>
      </form>
      <!-- debug (optional) -->
      <!-- pre style="opacity:.6">debug: {{ form.value | json }}</pre> -->
    </section>
  `,
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  form = this.fb.nonNullable.group({
    email: ['user@example.com', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  constructor(private router: Router, private storage: BrowserStorageService) {}

  login() {
    const hasSecret = !!this.storage.get('totp_secret');
    this.router.navigate([hasSecret ? '/2fa-verify' : '/2fa-setup']);
  }
}
