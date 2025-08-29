import { Injectable } from '@angular/core';
import * as OTPAuth from 'otpauth';

@Injectable({ providedIn: 'root' })
export class TotpService {
  private totpFrom(secretBase32: string, issuer = 'Ng2FA-PWA', label = 'user@example.com') {
    return new OTPAuth.TOTP({
      issuer,
      label,
      algorithm: 'SHA1',
      digits: 6,
      period: 30,
      secret: OTPAuth.Secret.fromBase32(secretBase32),
    });
  }

  generateSecret(): string {
    const secret = new OTPAuth.Secret({ size: 20 });   // 160-bit
    return secret.base32;
  }

  keyUri(userLabel: string, issuer: string, secretBase32: string): string {
    return this.totpFrom(secretBase32, issuer, userLabel).toString();
  }

  verify(token: string, secretBase32: string): boolean {
    const delta = this.totpFrom(secretBase32).validate({
      token: token.replace(/\s+/g, ''),
      window: 1, // allow ±1 step
    });
    return delta !== null;
  }

  generateCurrent(secretBase32: string): string {
    return this.totpFrom(secretBase32).generate();
  }
}
