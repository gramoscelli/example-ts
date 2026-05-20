// archivo: cuenta.ts

// Clase Cuenta
import { Dinero } from "./dinero";

export class Cuenta {
  private balance: Dinero;

  constructor() {
    this.balance = new Dinero(0);
  }

  public ingresar(cantidad: Dinero): void {
    this.balance.sumar(cantidad);
  }

  public retirar(cantidad: Dinero): void {
    this.balance.restar(cantidad);
  }

  public getSaldo(): Dinero {
    return this.balance;
  }
}
