import { Injectable } from "@angular/core";

@Injectable()
export class CarService{
    getMechList(){
        return["JOhn", "Peter"];
    }

    getAvailableSlots(){
        let morningtime = "10:AM";
        let Afternoontime = "3:00PM";
        let eveningTime = "7:00PM";
        return ["morningtime", "Afternoontime", "eveningTime"];
    }
}