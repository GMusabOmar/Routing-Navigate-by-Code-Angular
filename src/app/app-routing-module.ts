import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePage } from './home-page/home-page';
import { ItemsPage } from './items-page/items-page';

const routes: Routes = [
  {
    path: 'HomePage',
    component: HomePage,
  },
  {
    path: 'Items',
    component: ItemsPage,
  },
  { path: '', redirectTo: 'HomePage', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
