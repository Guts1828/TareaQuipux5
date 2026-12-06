// Componente raíz: SOLO lógica. La vista está en app.component.html y los estilos en app.component.css
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SaludoComponent } from './saludo/saludo.component';
import { ListaComponent } from './lista/lista.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, SaludoComponent, ListaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  // Ejercicio 2: propiedad enlazada con [(ngModel)]
  titulo = 'Proyecto Base Angular';

  // Estado reactivo con signal
  contador = signal(0);

  // Ejercicio 3: datos para la lista
  frutas = ['Manzana', 'Banano', 'Mango', 'Lulo'];

  // Ejercicio 5: color de fondo que se publica como variable CSS
  colorFondo = '#f0f4ff';

  cambiarTitulo() {
    this.titulo = 'Título cambiado desde el método';
  }

  // Recibe el valor emitido por el hijo (@Output)
  recibir(nuevoValor: number) {
    this.contador.set(nuevoValor);
  }

  // Ejercicio 4: reset
  reset() {
    this.contador.set(0);
  }
}
