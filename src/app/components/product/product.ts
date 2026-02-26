import { Component, inject } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductApiService } from '../../services/product-api.service';

@Component({
  selector: 'app-product',
  imports: [AsyncPipe, CurrencyPipe, RouterLink],
  templateUrl: './product.html',
  styleUrls: ['./product.css']
})
export class Product {
  private readonly productApi = inject(ProductApiService);
  protected readonly products$ = this.productApi.getProducts(12);
}


