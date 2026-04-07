import { Component, Input } from '@angular/core';
import Product from '../../interfaces/Product';

@Component({
  selector: 'app-product-item',
  imports: [],
  templateUrl: './product-item.html',
  styleUrl: './product-item.css',
})
export class ProductItem {
  @Input() product: Product = {
    id: 1,
    name: "iPhone 13 Pro Max 256GB",
    image: "https://via.placeholder.com/250",
    description: "Điện thoại cao cấp của Apple, hiệu năng mạnh mẽ.",
    categoryId: 1,
    price: 20000000,
    sale: 15000000
  }
  addToCart(){
    
  }
}
