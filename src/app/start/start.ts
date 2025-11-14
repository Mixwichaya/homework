import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { Fast } from '../fast/fast';
import { Pickup } from '../pickup/pickup';
import { Howitwork } from '../howitwork/howitwork';
import { Mostpop } from '../mostpop/mostpop';
import { Whychooseus } from '../whychooseus/whychooseus';
import { Trush } from "../trush/trush";
import { Footer } from "../footer/footer";

@Component({
  selector: 'app-start',
  imports: [Navbar, Fast, Pickup, Howitwork, Mostpop, Whychooseus, Trush, Footer],
  templateUrl: './start.html',
  styleUrl: './start.css',
})
export class Start {

}
