class vehiculo{
    marca;
    modelo;
    año;
    constructor(marca,modelo,año){
        this.marca=marca;
        this.modelo=modelo;
        this.año=año;
    }
    auto(){
        return "acaba de ganarse un auto marca "+this.marca+ " modelo "+this.modelo +" del año "+this.año
    }
}
class coche extends vehiculo{
    numero_de_puertas;
    constructor(marca,modelo,año,numero_de_puertas){
        super(marca,modelo,año);
        this.numero_de_puertas=numero_de_puertas;
        
    }
    autito(){
        return super.auto()+ " el auto cuenta con "+this.numero_de_puertas+" puertas"
    }
}
let ve=new vehiculo("lamborgini","deportivo",2007)
console.log(ve.auto());


let au=new coche("lamborgini","deportivo",2007,2) 
console.log(au.autito());
