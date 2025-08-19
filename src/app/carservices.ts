import { EventEmitter, Injectable } from "@angular/core";
import { hydCarService } from "./hydcarservices";

@Injectable()
export class CarService{

    constructor(private hydservice:hydCarService){

    }
    getMechList(){
        return["JOhn", "Peter"];
    }

    

    getAvailableSlots(){
        let morningtime = "10:AM";
        let Afternoontime = "3:00PM";
        let eveningTime = "7:00PM";
        return ["morningtime", "Afternoontime", "eveningTime"];
    }

    moneyEventEmitter = new EventEmitter<any>();
    getPaymentDetails(moneyNotify:any){
        this.moneyEventEmitter.emit(moneyNotify);

    }

    getAllInfo(location:string){
        if(location == "Bangalore"){
            return "Car List : 20,000";

        }
        else if(location == "Hyderabad"){
            let info = this.hydservice.getCarListOfHyderabad();
            return info;

        }
        return null;
    }
}