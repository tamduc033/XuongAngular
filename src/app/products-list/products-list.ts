import { Component, Input } from '@angular/core';
import { ProductItem } from '../product-item/product-item';
import { CommonModule } from '@angular/common';
import Product from '../../interfaces/Product';

@Component({
  selector: 'app-products-list',
  imports: [ProductItem, CommonModule],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsList {
  @Input() products: Product[] = [
    {
      id: 1,
      name: "iPhone 13 Pro Max 256GB",
      image: "https://via.placeholder.com/250",
      description: "Điện thoại cao cấp của Apple, hiệu năng mạnh mẽ.",
      categoryId: 1,
      price: 20000000,
      sale: 15000000
    }
  ];
}
