import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // Estado: un signal con valor inicial 0
  protected readonly contador = signal(0);

  // Estado derivado: computed se recalcula solo cuando cambia contador
  protected readonly doble = computed(() => this.contador() * 2);
  protected readonly esPar = computed(() => this.contador() % 2 === 0);

  protected readonly nombre = signal('');

  protected incrementar(): void {
    this.contador.update((valor) => valor + 1);
  }

  protected decrementar(): void {
    this.contador.update((valor) => valor - 1);
  }

  protected reiniciar(): void {
    this.contador.set(0);
  }

  protected sumar(cantidad: number): void {
    this.contador.update((valor) => valor + cantidad);
  }
}
