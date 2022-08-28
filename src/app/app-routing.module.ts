import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';


const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/home/home.module').then(mod => mod.HomeModule),
  },
  {
    path: 'ilovewordart',
    loadChildren: () => import('./features/wordart/wordart.module').then(mod => mod.WordartModule),
  },
  {
    path: 'joydi',
    loadChildren: () => import('./features/joydi/joydi.module').then(mod => mod.JoydiModule),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
