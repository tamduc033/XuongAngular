import { Component } from '@angular/core';
import Product from '../../interfaces/Product';
import { ProductsList } from '../products-list/products-list';

@Component({
  selector: 'app-products',
  imports: [ProductsList],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products: Product[] = [
    {
      id: 1,
      name: "iPhone 13 Pro Max 256GB",
      image: "https://picsum.photos/1400/900?printing",
      description: "Điện thoại cao cấp của Apple, hiệu năng mạnh mẽ.",
      categoryId: 1,
      price: 20000000,
      sale: 15000000
    },
    {
      id: 2,
      name: "Samsung Galaxy S22 Ultra",
      image: "https://picsum.photos/1400/900?printing",
      description: "Flagship Samsung với camera cực đỉnh.",
      categoryId: 1,
      price: 18000000,
      sale: 14000000
    },
    {
      id: 3,
      name: "Laptop Dell XPS 13",
      image: "https://picsum.photos/1400/900?printing",
      description: "Laptop mỏng nhẹ, phù hợp học tập và làm việc.",
      categoryId: 2,
      price: 25000000,
      sale: 22000000
    },
    {
      id: 4,
      name: "Tai nghe AirPods Pro",
      image: "https://picsum.photos/1400/900?printing",
      description: "Tai nghe không dây chống ồn tốt.",
      categoryId: 3,
      price: 6000000,
      sale: 4500000
    },
    {
      id: 5,
      name: "Đồng hồ Apple Watch Series 8",
      image: "https://picsum.photos/1400/900?printing",
      description: "Đồng hồ thông minh theo dõi sức khỏe.",
      categoryId: 3,
      price: 12000000,
      sale: 9500000
    },
          {
        id: 6,
        name: "Tai nghe AirPods Pro",
        image: "https://picsum.photos/1400/900?printing",
        description: "Tai nghe không dây chống ồn tốt.",
        categoryId: 3,
        price: 6000000,
        sale: 4500000
      },
      {
        id: 7,
        name: "Đồng hồ Apple Watch Series 8",
        image: "https://picsum.photos/1400/900?printing",
        description: "Đồng hồ thông minh theo dõi sức khỏe.",
        categoryId: 3,
        price: 12000000,
        sale: 9500000
      } 
  ];
}
