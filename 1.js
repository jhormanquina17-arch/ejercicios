class persona{
    nombre;
    edad;
    pais;
    constructor(nombre, edad, pais){
        this.nombre=nombre;
        this.edad=edad;
        this.pais=pais;
        

    }
    informacion(){
        return "nombre "+ this.nombre+" su edad es :"+this.edad+" y vive en :"+this.pais 
    }
}
let rarito= new persona("alma",15,"colombia")
console.log(rarito.informacion());
let rana= new persona("marcelo",30,"peruano")
console.log(rana.informacion());
