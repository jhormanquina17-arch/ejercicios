class shape{

    constructor(){

    }

}
class circle extends shape{
    area;
    pi;
    radio;
    diametro;
    constructor(area,pi,radio,diametro){
        super()
        this.area=area;
        this.pi=pi;
        this.radio=radio;
        this.diametro=diametro;

    }
    are(){
        this.area= this.pi * this.radio*this.radio/this.diametro;
        return "el area de un circulo es:"+this.area
    }
}
class triangle extends shape{
    basec;
    areac;
    alturac;
    constructor(basec,areac,alturac){
        super();
        this.basec=basec;
        this.areac=areac;
        this.alturac=alturac;
    }
    ar(){
        this.areac=this.basec*this.alturac/2
        return "el area de un triangulo es de:"+ this.areac
    }

}
let cir=new circle(0,3.14159,5,2);
console.log(cir.are());


let arrr=new triangle(4,0,5)
console.log(arrr.ar());

