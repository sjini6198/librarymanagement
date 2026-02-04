import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-table',
  imports: [CommonModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Table {
   
products = 
   [ {name:'Aruna',books:'socialogy',author:'John',rate:250},
    {name:'Vishva',books:'Teminology',author:'Kenady',rate:500},
    {name:'icey',books:'Crystal',author:'Mike',rate:150},
    {name:'Ruba',books:'Account of life',author:'David',rate:350},
    {name:'Nibi',books:'Truth',author:'Robert',rate:520},
    {name:'chockey',books:'Gate of live ',author:'Peter',rate:260}
   ]

}