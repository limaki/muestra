import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.scss'
})
export class InicioComponent implements AfterViewInit  {

  constructor(private router: Router, private host: ElementRef<HTMLElement>) {}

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
  }

  ngAfterViewInit(): void {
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
