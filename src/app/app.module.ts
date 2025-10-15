import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AllComponent } from './all/all.component';
import { AppdataComponent } from './appdata/appdata.component';
import { CardComponent } from './card/card.component';
import { WebComponent } from './web/web.component';

@NgModule({
  declarations: [
    AppComponent,
    AllComponent,
    AppdataComponent,
    CardComponent,
    WebComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
