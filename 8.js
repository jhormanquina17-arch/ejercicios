class animal{
    especie;
    sonido;
    
    constructor(especie,sonido){
        this.especie=especie;
        this.sonido=sonido;
    }
    an(){
        return "su animal es un "+this.especie+" y hace este sonido "+this.sonido
    }
}
class perro extends animal{
    color;
    constructor(especie,sonido,color){
        super(especie,sonido)
        this.color=color;

    }
    c(){
        return super.an()+ " y su solor es " +this.color
    }
}
let a=new animal("felino","miao")
console.log(a.an());

let b= new perro("canino","guao","amarillo")
console.log(b.c());
 
