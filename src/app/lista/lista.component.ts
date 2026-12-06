// Ejercicio 3: componente que recibe un array y lo muestra con @for
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-lista',
  standalone: true,
  templateUrl: './lista.component.html',
  styleUrl: './lista.component.css',
})
export class ListaComponent {
  @Input() items: string[] = [];
}
