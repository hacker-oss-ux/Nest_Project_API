import { Component, inject } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map, switchMap } from 'rxjs/operators';
import { ProductApiService } from '../../services/product-api.service';

@Component({
  selector: 'app-singleview',
  imports: [AsyncPipe, CurrencyPipe, RouterLink],
  templateUrl: './singleview.html',
  styleUrl: './singleview.css'
})
export class Singleview {
  private readonly route = inject(ActivatedRoute);
  private readonly productApi = inject(ProductApiService);

  protected readonly product$ = this.route.paramMap.pipe(
    map((params) => Number(params.get('id'))),
    switchMap((id) => this.productApi.getProductById(id))
  );
}
