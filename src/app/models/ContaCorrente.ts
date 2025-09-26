import ContaBancaria from "./ContaBancaria";

export default class ContaCorrente extends ContaBancaria{
    //Propriedades
    private _limite: number;

    //Construtor
    constructor(saldoInicial: number, limite: number){
        super(saldoInicial);
        this._limite = limite;
    }

    sacar(valor: number): boolean{
        if(valor <= this._saldo + this._limite){
            this._saldo -= valor;
            return true;
        }
        return false;
    }
}