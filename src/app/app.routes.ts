import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { MenuComponent } from './pages/menu/menu';
import { PizzaDetailComponent } from './pages/pizza-detail/pizza-detail';
import { CarrelloComponent } from './pages/carrello/carrello';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'menu', component: MenuComponent },
    { path: 'pizze/:id', component: PizzaDetailComponent },
    { path: 'carrello', component: CarrelloComponent },

];