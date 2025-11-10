import { Component } from '@angular/core';

@Component({
  selector: 'app-depreciation',
  imports: [],
  templateUrl: './depreciation.html',
  styleUrl: './depreciation.css'
})
export class Depreciation {
  constructor() {
    this.LoadData();
    this.total = this.lsLoan.reduce((sum, loan) => sum + loan.inter, 0)
  }
 price: number = 4020;
  duration: number = 13;
  interest: number = 2;
  title: string = "Depriciation System";
  total: number = 0;
  gtotal: number = 0;

  lsLoan: { id: number; prin: number; inter: number;}[] = [];

  LoadData() {
    this.lsLoan = []; 
    const principal = this.price / this.duration;
    const interestPerMonth = this.price * (this.interest / 100);

    for (let i = 1; i <= this.duration; i++) {
      let data ={
        id: i,
        prin: principal,
        inter: interestPerMonth
      }
      this.lsLoan.push(data);
    }

   this.total = this.lsLoan.reduce((sum, item) => sum + item.inter, 0);
   this.gtotal = this.lsLoan.reduce((sum, item) => sum + item.prin + item.inter, 0);
  } 
}