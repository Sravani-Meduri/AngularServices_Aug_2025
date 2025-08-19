import { Component } from '@angular/core';
import { CarService } from '../carservices';

@Component({
  selector: 'app-comp-c',
  templateUrl: './comp-c.component.html',
  styleUrls: ['./comp-c.component.css']
})
export class CompCComponent {
//subscribing from compA
PaymentC : any;
constructor(private carservice:CarService){
  this.carservice.moneyEventEmitter.subscribe((result) =>{
    console.log("From Compc, result:" + result);
    this.PaymentC = result;
  })

}
}
