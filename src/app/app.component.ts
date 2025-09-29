import { Component, AfterViewInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./core/navbar/navbar.component";
import { InicioComponent } from "./components/inicio/inicio.component";
import { ServicesComponent } from "./components/services/services.component";
import { QuienesSomosComponent } from "./components/quienes-somos/quienes-somos.component";
import { ContactoSectionComponent } from "./components/contacto-section/contacto-section.component";
import { FooterComponent } from "./core/footer/footer.component";
import { WhatsappFabComponent } from "./share/whatsapp-fab/whatsapp-fab.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, InicioComponent, ServicesComponent, QuienesSomosComponent, ContactoSectionComponent, FooterComponent, WhatsappFabComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent  implements AfterViewInit {
  constructor(private route: ActivatedRoute) {}

  ngAfterViewInit(): void {
    const anchor = this.route.snapshot.data['anchor'] as string | undefined;
    if (anchor) {
      // esperar al render del DOM
      setTimeout(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 0);
    }
  }
}
