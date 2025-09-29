import { Component, HostListener } from '@angular/core';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']  // <- corregido
})
export class NavbarComponent {
  isOpen = false;
  isScrolled = false;

  constructor(private router: Router) {
    // Cierra el menú cuando cambia la ruta (útil para routerLink en móvil)
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(() => {
        if (this.isOpen) this.isOpen = false;
      });
  }

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled = window.scrollY > 12;
  }

  toggle() { this.isOpen = !this.isOpen; }
  close()  { this.isOpen = false; }

  async goTo(fragment: string) {
    if (!location.pathname.endsWith('/')) {
      await this.router.navigateByUrl('/');
      setTimeout(() => this.scroll(fragment), 0);
    } else {
      this.scroll(fragment);
    }
  }
  private scroll(fragment: string) {
    const el = document.getElementById(fragment);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.close();
  }
}
