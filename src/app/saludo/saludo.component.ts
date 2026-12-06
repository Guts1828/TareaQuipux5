// Componente hijo: SOLO lógica. Vista en saludo.component.html, estilos en saludo.component.css
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-saludo',
  standalone: true,
  templateUrl: './saludo.component.html',
  styleUrl: './saludo.component.css',
})
export class SaludoComponent {
  // Padre → hijo
  @Input() contador: number = 0;

  // Hijo → padre
  @Output() incrementar = new EventEmitter<number>();

  sumar() {
    this.incrementar.emit(this.contador + 1);
  }
}
