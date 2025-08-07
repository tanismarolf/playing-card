import { Component } from '@angular/core';
import { PlayingCard } from './playing-card/playing-card';


@Component({
  selector: 'app-root',
  imports: [PlayingCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
