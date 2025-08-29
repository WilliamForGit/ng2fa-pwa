// src/app/components/qr/qr.component.ts
import { Component, ElementRef, Input, OnChanges, ViewChild, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import QRCode from 'qrcode';

@Component({
  selector: 'app-qr',
  standalone: true,
  template: `<canvas #canvas aria-label="TOTP QR"></canvas>`,
  styles: [`canvas { max-width: 280px; height: auto; }`]
})
export class QrComponent implements OnChanges {
  @Input() value = '';
  @ViewChild('canvas', { static: true }) canvas!: ElementRef<HTMLCanvasElement>;
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}
  async ngOnChanges(): Promise<void> {
    if (!this.value || !this.canvas) return;
    if (!isPlatformBrowser(this.platformId)) return; // skip on SSR
    await QRCode.toCanvas(this.canvas.nativeElement, this.value, { errorCorrectionLevel: 'M' });
  }
}
