import { LOCALE_ID, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { appConfig } from './app.config';
import { EditPolicyComponent } from './pages/edit-policy/edit-policy.component';
import { AddPolicyComponent } from './pages/add-policy/add-policy.component';
import { ViewPolicyComponent } from './pages/view-policy/view-policy.component';
import { AppRoutingModule } from './app-routing.module';
import { MatButtonModule } from '@angular/material/button';
import { provideClientHydration } from '@angular/platform-browser';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { provideHttpClient } from '@angular/common/http';

@NgModule({
  imports: [
    AppRoutingModule,
    BrowserModule,
    MatButtonModule,
    MatSelectModule,
    MatFormField,
    MatInputModule,
    MatLabel,
    ReactiveFormsModule,
    MatTableModule,
    FormsModule,
    MatIconModule,
  ],
  declarations: [
    AppComponent,
    EditPolicyComponent,
    AddPolicyComponent,
    ViewPolicyComponent,
  ],
  bootstrap: [AppComponent],
  providers: [
    { provide: LOCALE_ID, useValue: 'en-GB' },
    { provide: 'APP_CONFIG', useValue: appConfig },
    provideAnimationsAsync(),
    provideClientHydration(),
    provideNativeDateAdapter(),
    provideHttpClient(),
  ],
})
export class AppModule {}
