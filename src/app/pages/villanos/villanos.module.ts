import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { VillanosPageRoutingModule } from './villanos-routing.module';

import { VillanosPage } from './villanos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    VillanosPageRoutingModule
  ],
  declarations: [VillanosPage]
})
export class VillanosPageModule {}
