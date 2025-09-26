import { useState } from "react";
import ContaCorrente from "../models/ContaCorrente";


export default function useConta() {
  const [_conta] = useState(new ContaCorrente(1000, 500));
  const [saldo, setSaldo] = useState(_conta.getSaldo());

  //depositar
  function depositar(valor: number) {
    _conta.depositar(valor);
    setSaldo(_conta.getSaldo());
  }

  //sacar
  function sacar(valor: number) {
    if (_conta.sacar(valor)) {
      setSaldo(_conta.getSaldo());
    } else {
      alert("Saldo insuficiente");
    }
  }

  return { saldo, depositar, sacar };
}