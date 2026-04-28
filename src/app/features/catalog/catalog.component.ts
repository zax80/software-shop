import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../shared/interfaces/product';
import { TruncatePipe } from '../../shared/pipes/truncate.pipe';
import { switchMap } from 'rxjs';
import { of } from 'rxjs';

@Component({
  selector: 'app-catalog',
  imports: [RouterLink, TruncatePipe],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css'
})
export class CatalogComponent implements OnInit {
  private productService = inject(ProductService);
  cartService = inject(CartService);

  products: Product[] = [];
  isLoading = true;
  error = '';

  ngOnInit(): void {
    of(null).pipe(
      switchMap(() => this.productService.getAll())
    ).subscribe({
      next: (data) => {
        this.products = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = err.message || 'Failed to load products. Please try again.';
        this.isLoading = false;
      }
    });
  }
}