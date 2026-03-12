class Producto {
  nombre: string;
  precioenUnidad: number;
  cantidad: number;
  iva: number; //  0.13 por 13% IVA Impuesto


  constructor(nombre: string, precioenUnidad: number, cantidad: number, iva = 0.13) {
    this.nombre = nombre;
    this.precioenUnidad = precioenUnidad;
    this.cantidad = cantidad;
    this.iva = iva;
  }

  // Aplicando El Descuento (porcentaje)
  calculandoelTotal(descuentoPercent: number): void {
    const subtotal = this.precioenUnidad * this.cantidad;
    const descuento = subtotal * (descuentoPercent / 100);
    const baseImponible = subtotal - descuento;
    const iva = baseImponible * this.iva;
    const total = baseImponible + iva;

    console.log(`Cantidad del producto: ${this.cantidad}`);
    console.log(`Precio: $${this.precioenUnidad.toFixed(2)}`);
    console.log(`Descuento: ${descuentoPercent}%`);
    console.log(`Iva: $${iva.toFixed(2)}`);
    console.log(`Total a pagar: $${total.toFixed(2)}`);
  }
}

// Ejemplo En Ejecusion
const prod = new Producto('Camisa', 14.9, 5);
prod.calculandoelTotal(5);