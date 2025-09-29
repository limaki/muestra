import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  year = new Date().getFullYear();

  /** Marca */
  @Input() companyName = 'DivoSoft';
  @Input() logoSrc: string | null = 'divo_soft.png';
  @Input() logoAlt = 'DivoSoft';
  @Input() logoText = 'DivoSoft';
  @Input() tagline = 'Desarrollo de software y diseño web modernos, simples y efectivos.';

  /** Contacto */
  @Input() phone = '+54 9 11 3216-8372';
  @Input() email = 'contacto@divossoft.com';
  @Input() location = 'Buenos Aires, Argentina';

  /** Redes */
  @Input() whatsappNumber = '5491132168372'; // para wa.me
  @Input() instagramUser = 'divo_soft';

  /** Legales (opcionales) */
  @Input() showLegal = true;
  @Input() termsRoute: string | null = null;       // p.ej. '/terminos'
  @Input() privacyRoute: string | null = null;     // p.ej. '/privacidad'

  get whatsappHref(): string {
    const text = encodeURIComponent('Hola, vengo desde la web de Divossoft. Me gustaría más info.');
    return `https://wa.me/${this.whatsappNumber}?text=${text}`;
  }
  get instagramHref(): string {
    return `https://instagram.com/${this.instagramUser}`;
  }
  get telHref(): string {
    return `tel:${this.phone.replace(/\s|\+/g, '')}`;
  }
  get mailHref(): string {
    return `mailto:${this.email}`;
  }

  backToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
