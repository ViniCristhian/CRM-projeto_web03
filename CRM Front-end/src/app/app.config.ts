import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { JWT_OPTIONS, JwtHelperService } from '@auth0/angular-jwt';
import { IfitnessHttpInterceptor } from './security/crm-http-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(
      withInterceptorsFromDi() // Permite o uso do IfitnessHttpInterceptor registrado abaixo
    ),
    { provide: HTTP_INTERCEPTORS, useClass: IfitnessHttpInterceptor, multi: true },
    provideRouter(routes),
    // O JwtHelperService apenas ler conteudo e validade do token.
    // As requisicoes autenticadas sao tratadas pelo IfitnessHttpInterceptor.
    { provide: JWT_OPTIONS, useValue: {} },
    JwtHelperService,
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: 'none'
        }
      }
    })
  ]
};