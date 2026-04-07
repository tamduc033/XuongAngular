import { Component } from '@angular/core';
import { ProductsList } from '../products-list/products-list';
import Product from '../../interfaces/Product';
import { CommonModule } from '@angular/common';
import { ProductService } from '../services/product-service';

@Component({
  selector: 'app-home',
  imports: [ProductsList,CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  newPs: Product[] = [];
  constructor(private ps:ProductService){}
  ngOnInit(): void {
    this.ps.getProducts().subscribe(data=>{
      this.newPs= data;
    })
  }
}
