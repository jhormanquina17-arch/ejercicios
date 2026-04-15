class bank{
    nombres_de_bancos;
    sucursales=[]
    constructor(nombres_de_bancos){
        this.nombres_de_bancos=nombres_de_bancos
       
    }
    
    sucursales(sucur){
        this.sucursales.push(sucur)
        return "las nuevas suscursales son "+this.sucur+"del el banco"+this.nombres_de_bancos
    }
    suc(sucur){
        this.sucursales=this.sucursales.filter(b=>b !==sucur);
        return "las sucursales son "+this.sucur+"a sido eliminado de"+this.nombres_de_bancos
    }
    su(){
        return "sucursales"+this.sucursales
    }
    
      
    }
    let nuevasucursal= new bank("bancolombia")
    console.log(nuevasucursal.sucu("norte"));
     console.log(nuevasucursal("sur"));
     console.log(nuevasucursal("oeste"));
