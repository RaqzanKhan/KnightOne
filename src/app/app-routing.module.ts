import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AllComponent } from './all/all.component';
import { CardComponent } from './card/card.component';
import { WebComponent } from './web/web.component';
import { AppdataComponent } from './appdata/appdata.component';

const routes: Routes = [
  { path: '', redirectTo: '/all', pathMatch: 'full' },
  { path: 'all', component: AllComponent },
  { path: 'appdata', component: AppdataComponent },
  { path: 'card', component: CardComponent },
  { path: 'web', component: WebComponent },
  { path: '**', redirectTo: '/all' }, // fallback
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {

}


