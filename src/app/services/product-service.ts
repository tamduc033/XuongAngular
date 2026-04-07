import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import Product from '../../interfaces/Product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiURL = 'http://localhost:3000/products';
  constructor(private http: HttpClient) { }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiURL);
  }

  getProductsByCategory(id: number | string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiURL}?categoryId=${id}`);
  }

  getProductsById(id: number | string): Observable<Product> {
    return this.http.get<Product>(`${this.apiURL}/${id}`);
  }

  getNewProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(
      `${this.apiURL}?_sort=id&_order=desc&_limit=4`
    );

  }
}