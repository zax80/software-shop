import { Injectable, signal, computed, inject, effect } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { Product } from '../../shared/interfaces/product';
import { CartItem } from '../../shared/interfaces/cart';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private router = inject(Router);
  private authService = inject(AuthService);
  private items = signal<CartItem[]>(this.loadFromStorage());

  cartItems = computed(() => this.items());
  cartCount = computed(() => this.items().reduce((acc, item) => acc + item.quantity, 0));
  cartTotal = computed(() => this.items().reduce((acc, item) => acc + item.product.price * item.quantity, 0));

  constructor() {
    effect(() => {
      localStorage.setItem('cart', JSON.stringify(this.items()));
    });
  }

  private loadFromStorage(): CartItem[] {
    try {
      const stored = localStorage.getItem('cart');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  addToCart(product: Product): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    const current = this.items();
    const existing = current.find(item => item.product._id === product._id);

    if (existing) {
      this.items.set(current.map(item =>
        item.product._id === product._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      this.items.set([...current, { product, quantity: 1 }]);
    }
  }

  removeFromCart(productId: string): void {
    this.items.set(this.items().filter(item => item.product._id !== productId));
  }

  clearCart(): void {
    this.items.set([]);
  }
}