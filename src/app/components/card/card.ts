import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  

    users = [
  { number: 5324, name:'jisha', books: 'Childhood' ,author:'Maxim Gorky'},
  { number: 5854,name: 'Blessy', books: 'A Himalayan love story',author:'Namita' },
  { number: 5654,name: 'Akil', books: 'Das kapital',author:'karl mark' },
  { number: 4555,name: 'Ani', books: 'East West',author:'Salman Rush' },
  { number: 4874,name: 'Nibi', books: 'Chandalika',author:'Tagore' },
 
 
  
];
}