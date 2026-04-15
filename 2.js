class rectangle{
    ancho;
    alto;
    constructor(ancho,alto){
        this.ancho=ancho;
        this.alto=alto;

    }
    informacion(){
      return "el area es:"+  this.ancho * this.alto;
    }
    informacin(){
     return "el perimetro es :"+ 2*this.ancho+this.alto
    }
} 
let area=new rectangle(10,2);
console.log(area.informacion());
let perimetro =new rectangle(3,2)
console.log(perimetro.informacin());

