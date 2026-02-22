import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PizzaService, Pizza } from '../../services/pizza';

@Component({
    selector: 'app-carrello',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './carrello.html',
    styleUrls: ['./carrello.css']
})
export class CarrelloComponent implements OnInit {
    cart: Pizza[] = [];
    showThanks = false;

    constructor(
    private pizzaService: PizzaService,
    private router: Router
    ) {}

    ngOnInit(): void {
    this.cart = this.pizzaService.getCart();
    }

    loadCart() {
    this.pizzaService.getPizzas().subscribe(pizzas => {
        this.cart = pizzas.filter(p => (p.qty || 0) > 0);
    });
    }

    getTotal(): number {
    return this.cart.reduce((sum, p) => sum + p.price * (p.qty || 0), 0);
    }

    buy() {
    this.showThanks = true;
    }

    backHome() {
    this.pizzaService.resetCart();
    this.router.navigate(['/']);
    }
}