class bankaccount{
    numero_de_cuenta;
    nombre;
    saldo; 
    depositar;
    retirar;
    transferir;
    constructor(numero_de_cuenta,nombre,saldo,depositar,retirar,transferir){
        this.numero_de_cuenta=numero_de_cuenta;
        this.nombre=nombre;
        this.saldo=saldo;
        this.depositar=depositar;
        this.retirar=retirar;
        this.transferir=transferir;

    }
    dep(){
        this.depostar=this.depositar+this.saldo
        this.retira=this.retirar-this.saldo
        this.tranferir=this.saldo-this,this.transferir
        return "su saldo es de "+this.saldo+" va a depositar"+ this.depositar+" y retiro "+this.retirar+" y transfirio "+this.transferir
    }
}
let s=new bankaccount(12345,"agrario",2000,300,0,0,0)
console.log(s.dep());
let d= new bankaccount(12345,"agrario",20000,0,10000,0,0)
console.log(d.dep());

