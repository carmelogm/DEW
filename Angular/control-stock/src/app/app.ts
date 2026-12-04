import { Component } from '@angular/core';

interface Producto {
  id: number;
  nombre: string;
  stock: number;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  titulo: string = 'Control de existencias';

  productos: Producto[] = [
    { id: 1, nombre: 'Teclado', stock: 5 },
    { id: 2, nombre: 'Ratón', stock: 3 },
    { id: 3, nombre: 'Monitor', stock: 0 },
    { id: 4, nombre: 'Auriculares', stock: 8 }
  ];

  incrementarStock(producto: Producto): void {
    producto.stock++;
  }

  decrementarStock(producto: Producto): void {
  producto.stock--;
  }
}
