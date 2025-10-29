import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { TokenInterceptor } from './app/core/interceptors/token.interceptor';

// Importando os ícones
import { LucideAngularModule, Plus, LogOut, Edit, Trash2, DollarSign, ArrowDownCircle } from 'lucide-angular';
import { importProvidersFrom } from '@angular/core';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([TokenInterceptor])),
    importProvidersFrom(LucideAngularModule.pick({ Plus, LogOut, Edit, Trash2, DollarSign, ArrowDownCircle }))
]
}).catch(err => console.error(err));
