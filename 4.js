class BankAccount{
    saldo;
    numero_de_cuenta;
    constructor(saldo,numero_de_cuenta){
        this.saldo=saldo;
        this.numero_de_cuenta=numero_de_cuenta;
    }
    inf(){
        return  "su numero de cuenta es "+this.numero_de_cuenta+" y su saldo es de  "+this.saldo

    }
}
class depositar extends BankAccount{
    depo;
    constructor(saldo,numero_de_cuenta,depo){
        super(saldo,numero_de_cuenta);
        this.depo=depo;
    }
    dep(){
         this.saldo=this.depo + this.saldo
         return this.saldo +" se le aumento "+this.depo
    }
}
class retirar extends BankAccount{
    reti;
    constructor(saldo,numero_de_cuenta,reti){
        super(saldo,numero_de_cuenta);
        this.reti=reti;
    }
    ret(){
        this.saldo=this.saldo-this.reti
        return  this.reti +" esto se le retiro y quedo "+ this.saldo
    }

}
let ba=new BankAccount(2000,1876)
console.log(ba.inf());


let de=new depositar(2000,1876,1000);
console.log(de.dep());

let re=new retirar(2000,1876,400);
console.log(re.ret());

