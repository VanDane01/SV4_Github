import { Component } from '@angular/core';

@Component({
  selector: 'app-recipt',
  imports: [],
  templateUrl: './recipt.html',
  styleUrl: './recipt.css'
})
export class Recipt {

 inc_number="*0995239751*";

  productList = [

  {
    pid: 1001,
    item: 'FELET WOVEN 1000 GOLD',
    qty: 2,
    price: 120
  },
  {
    id: 1002,
    item: 'LI-NING AXFORCE 90 NEW',
    qty: 1,
    price: 195
  },
  {
    id: 1003,
    item: 'YONEX COMFORT Z3',
    qty: 1,
    price:125
  },
  {
    id: 1004,
    item: 'YONEX ROUND NECK SHIRT',
    qty: 3,
    price: 30
  },
  {
    id: 1005,
    item: 'YONEX MEN SHORTS',
    qty: 2,
    price: 25
  },
  
]
total = this.productList.reduce((acc,obj) => acc + obj.price ,0);

}
