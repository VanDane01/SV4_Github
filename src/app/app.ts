import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { Code } from './code/code';
import { Mdb } from './mdb/mdb';
import { Recipt } from "./recipt/recipt";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'webApp';
}
