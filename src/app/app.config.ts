// src/app/app.config.ts
import { 
  ApplicationConfig, 
  provideZoneChangeDetection,
  APP_INITIALIZER                    // ✅ import this
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { ErrorInterceptor } from './Interceptor/error-interceptor';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { AppInitService } from './Service/app-init.service';

function initConfig(appInit: AppInitService) {
  return () => appInit.loadConfig();  // ✅ returns a function
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimationsAsync(),
    providePrimeNG({ theme: { preset: Aura } }),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withInterceptors([ErrorInterceptor])),

    // ✅ Register APP_INITIALIZER — runs loadConfig before app starts
    AppInitService,
    {
      provide: APP_INITIALIZER,
      useFactory: initConfig,
      deps: [AppInitService],
      multi: true
    }
  ]
};