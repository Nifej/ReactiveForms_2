import { Component } from '@angular/core';
import { AgendaContatos } from './agenda/agenda';

@Component({
  selector: 'app-root',
  imports: [AgendaContatos],
  template: `<app-agenda></app-agenda>`
})
export class App {}