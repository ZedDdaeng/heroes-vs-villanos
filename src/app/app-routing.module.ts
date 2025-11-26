import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./tabs/tabs.module').then((m) => m.TabsPageModule),
  },
  {
    path: 'favoritos',
    loadChildren: () =>
      import('./pages/favoritos/favoritos.module').then((m) => m.FavoritosPageModule),
  },
  {
    path: 'detalle',
    loadChildren: () =>
      import('./pages/detalle/detalle.module').then((m) => m.DetallePageModule),
  },
  {
    path: 'search',
    loadChildren: () => import('./pages/search/search.module').then( m => m.SearchPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}