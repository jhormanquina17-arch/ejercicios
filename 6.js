class employee{
    nombre;
    salario;
    salario_anual;
    constructor(nombre,salario,salario_anual){
        this.nombre=nombre;
        this.salario=salario;
        this.salario_anual=salario_anual;
    
    }
    emp(){
        this.salario_anual =this.salario*12
        return "el empleado "+this.nombre+" recibe un salario de "+this.salario+" y su salario anual es de "+this.salario_anual

    }
}
class manager extends employee{
    departamento;
    bonificaciones;
    constructor(nombre,salario,salario_anual,departamento,bonificaciones){
        super(nombre,salario,salario_anual)
        this.departamento=departamento;
        this.bonificaciones=bonificaciones;
    }
    depp(){
          this.salario_anual =this.salario*12 + this.bonificaciones
          return super.emp()+" y sus bonificaciones insluidas el total es: "+this.bonificaciones
    }
}
let sal=new employee("andres",1300000,0)
console.log(sal.emp());


let dep=new manager("andres",2000000,0,"dep1",200000)
console.log(dep.depp());

let ti=new manager("yuliana",30000000,0,"dep1",2000000)
console.log(ti.depp());
