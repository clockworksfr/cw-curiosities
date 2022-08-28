import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {FlipflopComponent} from './flipflop.component';

const routes: Routes = [{
  path: '',
  component: FlipflopComponent
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FlipflopRoutingModule { }
