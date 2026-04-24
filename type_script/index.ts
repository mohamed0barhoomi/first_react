interface car {
    create : string,
    model : string,
    year: number,
    state :()=> void 
}
class config_car implements car {
    create: string;
    model: string;
    year: number;

    
    constructor (carete : string,model : string,year : number){
        this.create = carete;
        this.model=model;
        this.year=year;
        
    }
    state =() =>{
        console.log(`the car is ${this.create} model ${this.model} year ${this.year}\n her is  Moteur démarré`);
    }
}

const mycar = new config_car("toyota","corolla",2020)
mycar.state()