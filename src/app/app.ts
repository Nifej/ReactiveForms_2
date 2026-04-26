import { Component } from '@angular/core';
import { AgendaContatos } from './agenda/agenda';

@Component({
  selector: 'app-root',
  imports: [AgendaContatos],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}