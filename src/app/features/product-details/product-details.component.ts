import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../shared/interfaces/product';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);
  authService = inject(AuthService);
  cartService = inject(CartService);

  product: Product | null = null;
  isLoading = true;
  error = '';

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.router.navigate(['/catalog']);
      return;
    }

    this.productService.getById(id).subscribe({
      next: (data) => {
        this.product = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Product not found.';
        this.isLoading = false;
      }
    });
  }

  isOwner(): boolean {
    return this.authService.currentUser()?._id === this.product?.owner._id;
  }

  deleteProduct(): void {
    if (!this.product) return;

    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.delete(this.product._id).subscribe({
        next: () => {
          this.router.navigate(['/catalog']);
        },
        error: (err) => {
          this.error = 'Failed to delete product.';
        }
      });
    }
  }
}
