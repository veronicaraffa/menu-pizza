import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Pizza {
  id: number;
  name: string;   
  price: number;
  image: string;
  qty?: number;   
}

@Injectable({
  providedIn: 'root'
})
export class PizzaService {
  private apiUrl = 'https://my-json-server.typicode.com/zoelounge/menupizza/cards';
  
  private pizzasSignal = signal<Pizza[]>([]);
  

  constructor(private http: HttpClient) {}

  setPizzas(pizzas: Pizza[]) {
  this.pizzasSignal.set(pizzas);
}

getAll(): Pizza[] {
  return this.pizzasSignal();
}

getCart(): Pizza[] {
  return this.pizzasSignal().filter(p => (p.qty || 0) > 0);
}

resetCart() {
  const reset = this.pizzasSignal().map(p => ({ ...p, qty: 0 }));
  
  this.pizzasSignal.set(reset);
}

removePizza(id: number) {
  const updated = this.pizzasSignal().filter(p => p.id !== id);
  this.pizzasSignal.set(updated);
}

  getPizzas(): Observable<Pizza[]> {
    console.log('SERVICE: chiamata partita ->', this.apiUrl);
    return this.http.get<Pizza[]>(this.apiUrl);
  }
}
