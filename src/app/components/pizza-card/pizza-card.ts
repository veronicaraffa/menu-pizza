import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Pizza } from '../../services/pizza';

@Component({
  selector: 'app-pizza-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pizza-card.html',
  styleUrls: ['./pizza-card.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PizzaCardComponent {
  @Input() pizza!: Pizza;

  @Output() add = new EventEmitter<Pizza>();
  @Output() remove = new EventEmitter<Pizza>();
  @Output() open = new EventEmitter<Pizza>();
  @Output() delete = new EventEmitter<Pizza>();

  onAdd(e: Event) {
    e.stopPropagation();
    this.add.emit(this.pizza);
  }

  onRemove(e: Event) {
    e.stopPropagation();
    this.remove.emit(this.pizza);
  }

  onOpen() {
    this.open.emit(this.pizza);
  }

  onDelete(e: Event) {
    e.stopPropagation();
    this.delete.emit(this.pizza);
  }
}