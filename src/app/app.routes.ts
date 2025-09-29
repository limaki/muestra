import { Routes } from '@angular/router';
import { ContactoSectionComponent } from './components/contacto-section/contacto-section.component';
import { QuienesSomosComponent } from './components/quienes-somos/quienes-somos.component';
import { ServicesComponent } from './components/services/services.component';
import { InicioComponent } from './components/inicio/inicio.component';

export const routes: Routes = [
  // Home
  { path: '', component: InicioComponent, title: 'Divossoft — Desarrollo de software y diseño web' },


  { path: 'servicios', component: ServicesComponent, data: { anchor: 'servicios' } },
  { path: 'quienes-somos', component: QuienesSomosComponent, data: { anchor: 'quienes-somos' } },
  { path: 'contacto', component: ContactoSectionComponent, data: { anchor: 'contacto' } },

  // Aliases / compat
  { path: 'inicio', redirectTo: '' },

  // 404 → Home
  { path: '**', redirectTo: '' }
];
