export default abstract class ContaBancaria{
    //Propriedades
    protected _saldo: number;
    
    //Construtor
    constructor(saldoInicial: number){
        this._saldo = saldoInicial;
    }

    //Métodos
    getSaldo(): number{
        return this._saldo;
    }

    depositar(valor: number): void{
        if(valor <= 0){
            throw new Error("O valor do depósito deve ser maior que zero.");
        }
        this._saldo += valor;
    }
    sacar(valor: number): void{
        if(valor <= 0){
            throw new Error("O valor do saque deve ser maior que zero.");
        }
        if(valor > this._saldo){
            throw new Error("Saldo insuficiente para o saque.");
        }
        this._saldo -= valor;
    }
}
