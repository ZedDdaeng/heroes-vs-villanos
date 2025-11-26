import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'heroes',
        loadChildren: () =>
          import('../pages/heroes/heroes.module').then(m => m.HeroesPageModule)
      },
      {
        path: 'villanos',
        loadChildren: () =>
          import('../pages/villanos/villanos.module').then(m => m.VillanosPageModule)
      },
      {
        path: '',
        redirectTo: 'heroes',
        pathMatch: 'full',
      },
      {
        path: 'buscar',
        loadChildren: () =>
          import('../pages/search/search.module').then(m => m.SearchPageModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TabsPageRoutingModule {}