import { Component } from '@angular/core';
import { CarService } from '../carservices';

@Component({
  selector: 'app-comp-a',
  templateUrl: './comp-a.component.html',
  styleUrls: ['./comp-a.component.css']
})
export class CompAComponent {

  //using sonstrucotr, we use the service
  constructor(private carservice:CarService){

  }
mechlist : any;
carList: any;
  getMechList(){
    this.mechlist = this.carservice.getMechList();

  }

  eventsendMoney(){
    let yourpaymentmoney = "1000Rs";
    this.carservice.getPaymentDetails(yourpaymentmoney);
  }

  getInfoOfBangalore(){
    this.carList= this.carservice.getAllInfo("Bangalore");
  }
}
