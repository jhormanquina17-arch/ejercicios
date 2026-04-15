class product{
    id;
    nombre;
    precio;
    cantidad;
    total;
    constructor(id,nombre,precio,cantidad,total){
        this.id=id;
        this.nombre=nombre;
        this.precio=precio;
        this.cantidad=cantidad;
        this.total=total;
    }
    res(){
        this.total=this.precio*this.cantidad
        return "el id del producto :"+this.id+" su nombre es "+this.nombre+" y vale "+this.precio+" y compraste "+this.cantidad
    }

}
class personalcareproduct extends product{
    periodo_de_garantia
    constructor(id,nombre,precio,cantidad,total,periodo_de_garantia){
        super(id,nombre,precio,cantidad,total)
        this.periodo_de_garantia=periodo_de_garantia;
    }
    resu(){
        return super.res()+"el periodo de garantia es de "+this.periodo_de_garantia+" y el total es "+this.total

    }

}
let r=new product(228932,"computador",1000000,3)
console.log(r.res());

let w= new personalcareproduct(22222,"computador",1000000,3,0,12)
console.log(w.resu());
