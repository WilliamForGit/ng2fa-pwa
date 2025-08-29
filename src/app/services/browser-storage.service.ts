import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class BrowserStorageService {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  get(key: string): string | null {
    return this.isBrowser ? window.localStorage.getItem(key) : null;
  }

  set(key: string, value: string): void {
    if (this.isBrowser) window.localStorage.setItem(key, value);
  }

  remove(key: string): void {
    if (this.isBrowser) window.localStorage.removeItem(key);
  }
}
