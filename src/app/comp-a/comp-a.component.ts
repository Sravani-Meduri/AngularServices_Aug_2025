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
  getMechList(){
    this.mechlist = this.carservice.getMechList();

  }
}
