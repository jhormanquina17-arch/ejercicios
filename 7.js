class book{
    titulo;
    autor;
    año_publicado;
    constructor(titulo,autor,año_publicado){
        this.titulo=titulo;
        this.autor=autor;
        this.año_publicado=año_publicado;
    }
    lib(){
        return " el libro "+this.titulo+" fue escrito por el autor "+this.autor+" publicado en el año "+this.año_publicado
    }
}
class ebook extends book{
    precio;
    constructor(titulo,autor,año_publicado,precio){
        super(titulo,autor,año_publicado)
        this.precio=precio;
    }
    ret(){
        return super.lib()+" ,el libro cuenta con un precio de  "+this.precio
        
    }
}
let li=new book(" el principito","diomedes",2009)
console.log(li.lib());

let p=new ebook(" el principito","diomedes",2009,19000)
console.log(p.ret());
