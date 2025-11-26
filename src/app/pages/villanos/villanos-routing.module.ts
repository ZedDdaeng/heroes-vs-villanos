import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { VillanosPage } from './villanos.page';

const routes: Routes = [
  {
    path: '',
    component: VillanosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VillanosPageRoutingModule {}
