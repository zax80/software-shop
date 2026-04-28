import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../shared/interfaces/product';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private productService = inject(ProductService);
  authService = inject(AuthService);
  cartService = inject(CartService);

  myProducts: Product[] = [];
  isLoading = true;
  error = '';

  ngOnInit(): void {
    this.productService.getAll().subscribe({
      next: (data) => {
        const userId = this.authService.currentUser()?._id;
        this.myProducts = data.filter(p => p.owner._id === userId);
        this.isLoading = false;
      },
      error: () => {
        this.error = 'Failed to load your products.';
        this.isLoading = false;
      }
    });
  }
}