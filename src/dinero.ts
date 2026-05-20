// archivo: dinero.ts

// Clase auxiliar Dinero (puedes ajustarla según necesidades reales)
export class Dinero {
  private valor: number;

  constructor(valor: number) {
    this.valor = valor;
  }

  public getValor(): number {
    return this.valor;
  }

  public sumar(cantidad: Dinero): void {
    this.valor += cantidad.getValor();
  }

  public restar(cantidad: Dinero): void {
    this.valor -= cantidad.getValor();
  }
}
