"use strict";
class config_car {
    create;
    model;
    year;
    constructor(carete, model, year) {
        this.create = carete;
        this.model = model;
        this.year = year;
    }
    state = () => {
        console.log(`the car is ${this.create} model ${this.model} year ${this.year}\n her is  Moteur démarré`);
    };
}
const mycar = new config_car("toyota", "corolla", 2020);
mycar.state();
