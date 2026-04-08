import { ApplicationConfig } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { provideStore } from '@ngrx/store';

import { HomeComponent } from './home/home.component';
import { ServiciosComponent } from './servicios/servicios.component';
import { serviciosReducer } from './store/servicios.reducer';

// Requisito 2: configuración de rutas con redirect y component
const routes: Routes = [
  { path: '', redirectTo: '/servicios', pathMatch: 'full' },     // redirect
  { path: 'servicios', component: ServiciosComponent },           // component
  { path: 'inicio', component: HomeComponent },
  { path: '**', redirectTo: '/servicios' }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideStore({ servicios: serviciosReducer })
  ]
};
