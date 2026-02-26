import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs/operators';

export interface ProductApiItem {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  category: string;
  thumbnail: string;
  images: string[];
}

interface ProductApiResponse {
  products: ProductApiItem[];
  total: number;
  skip: number;
  limit: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://dummyjson.com/products';

  getProducts(limit = 12) {
    return this.http
      .get<ProductApiResponse>(`${this.baseUrl}?limit=${limit}`)
      .pipe(map((response) => response.products));
  }

  getProductById(id: number) {
    return this.http.get<ProductApiItem>(`${this.baseUrl}/${id}`);
  }
}
