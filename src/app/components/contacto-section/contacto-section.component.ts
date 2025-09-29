import { AfterViewInit, Component, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contacto-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contacto-section.component.html',
  styleUrls: ['./contacto-section.component.scss']
})
export class ContactoSectionComponent implements AfterViewInit {

  // WhatsApp (Argentina). Podés cambiar el número si hace falta:
  // Flyer: +54 9 11 3216-8372  -> formato wa.me = 5491132168372
  whatsappHref = 'https://wa.me/5491132168372';
  instagramHref = 'https://instagram.com/divo_soft';

  constructor(private host: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    // mismas animaciones on-scroll que usamos en el Home
    const items = this.host.nativeElement.querySelectorAll<HTMLElement>('[data-animate]');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const delay = e.target.getAttribute('data-delay') || '0s';
          (e.target as HTMLElement).style.setProperty('--anim-delay', delay);
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.18 });
    items.forEach(el => io.observe(el));
  }
}
