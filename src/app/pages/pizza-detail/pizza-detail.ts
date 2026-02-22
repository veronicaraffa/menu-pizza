import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PizzaService, Pizza } from '../../services/pizza';

@Component({
  selector: 'app-pizza-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './pizza-detail.html',
  styleUrls: ['./pizza-detail.css']
})
export class PizzaDetailComponent implements OnInit {
  pizza?: Pizza;

  constructor(
    private route: ActivatedRoute,
    private pizzaService: PizzaService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    console.log('DETTAGLIO: id pizza', id);

    this.pizzaService.getPizzas().subscribe({
      next: (data) => {
        this.pizza = data.find(p => p.id === id);
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Errore dettaglio pizza', err)
    });
  }
}