class mg {
    constructor(brand,price,colour,speed,mileage){
        this.brand=brand
        this.price=price
        this.colour=colour
        this.speed=speed
        this.mileage=mileage
    }
    output (){console.log(`i want best ${this.brand} car \nI need budget ${this.price} below \nWant some attractive ${this.colour}colour \nspeed level ${this.speed} km/h \n need minimum ${this.mileage}mileage`)}
    
    }

    const carmodel = new mg("MG hector","25,00,000","Black",120,25)
    carmodel.output()