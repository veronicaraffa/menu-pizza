import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PizzaService, Pizza } from '../../services/pizza';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { ChangeDetectorRef } from '@angular/core';
import { PizzaCardComponent } from '../../components/pizza-card/pizza-card';
import { ChangeDetectionStrategy } from '@angular/core';


@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, PizzaCardComponent], 
  templateUrl: './menu.html',
  styleUrls: ['./menu.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MenuComponent implements OnInit 
{
  pizzas: Pizza[] = [];

  constructor(
    private pizzaService: PizzaService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

ngOnInit(): void {
  this.load();
  this.router.events
    .pipe(filter(e => e instanceof NavigationEnd))
    .subscribe(() => {
      this.load();
    });
}

load() {
  console.log('MENU: load()');

  this.pizzaService.getPizzas().subscribe({
  next: (data) => {
  const existing = this.pizzaService.getAll();

  if (existing.length > 0) {
    this.pizzas = existing;
  } else {
    this.pizzas = data.map(p => ({ ...p, qty: 0 }));
    this.pizzaService.setPizzas(this.pizzas);
  }

  this.cdr.detectChanges();
},
    error: (err) => {
      console.error('MENU: errore', err);
      this.pizzas = [];
      this.cdr.detectChanges();
    }
  });
}

  add(pizza: Pizza) {
    pizza.qty!++;
  }

  remove(pizza: Pizza) {
    if (pizza.qty! > 0) pizza.qty!--;
  }

deletePizza(pizza: Pizza) {
  this.pizzas = this.pizzas.filter(p => p.id !== pizza.id);
  this.pizzaService.removePizza(pizza.id);
}

  openDetail(pizza: Pizza) {
    this.router.navigate(['/pizze', pizza.id]);
  }

  trackById(index: number, item: Pizza) {
  return item.id;
}

hasItemsInCart(): boolean {
  return this.pizzas.some(p => (p.qty || 0) > 0);
}

goToCart() {
  this.router.navigate(['/carrello']);
}
}