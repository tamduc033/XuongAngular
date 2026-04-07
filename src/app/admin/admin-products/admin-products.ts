import { Component } from '@angular/core';
import { Sidebar } from '../sidebar/sidebar';
import { CommonModule } from '@angular/common';
import Product from '../../../interfaces/Product';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-admin-products',
  imports: [Sidebar, CommonModule],
  templateUrl: './admin-products.html',
  styleUrl: './admin-products.css',
})
export class AdminProducts {
  productList: Product[] = [];
  constructor(private ps: ProductService) { }
  ngOnInit(): void {
    this.ps.getProducts().subscribe(data=>{
      this.productList = data;
    })
  }
}
