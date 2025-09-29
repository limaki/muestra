import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-whatsapp-fab',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './whatsapp-fab.component.html',
  styleUrls: ['./whatsapp-fab.component.scss']
})
export class WhatsappFabComponent implements OnInit, OnDestroy {
  /** Número en formato internacional sin '+' (ej: Argentina 11 -> 5491132168372) */
  @Input() phone = '5491132168372';
  /** Mensajes que rotan en el globito */
  @Input() messages: string[] = [
    '¡Contactanos por WhatsApp!',
    '¿Consultas? Escribinos',
    'Cotizá tu proyecto',
    'Estamos online',
  ];
  /** Cada cuántos ms cambia el mensaje del globito */
  @Input() rotateEveryMs = 4000;
  /** Mostrar/ocultar globito (el usuario puede cerrarlo) */
  showBubble = true;

  private i = 0;
  private timer?: any;

  get currentMessage(): string {
    return this.messages[this.i % this.messages.length] ?? '';
  }

  get waLink(): string {
    const text = encodeURIComponent(`${this.currentMessage} — Hola, vengo desde la web de Divossoft.`);
    return `https://wa.me/${this.phone}?text=${text}`;
  }

  ngOnInit(): void {
    if (this.messages.length > 1) {
      this.timer = setInterval(() => this.i++, this.rotateEveryMs);
    }
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);
  }

  closeBubble(): void {
    this.showBubble = false;
  }
}
