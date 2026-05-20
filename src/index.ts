// archivo: main.ts

import { Dinero } from "./dinero";
import { Cuenta } from "./cuenta";

const cuenta = new Cuenta();

cuenta.ingresar(new Dinero(100));
cuenta.retirar(new Dinero(30));

console.log("Saldo actual:", cuenta.getSaldo().getValor()); // Saldo actual: 70
