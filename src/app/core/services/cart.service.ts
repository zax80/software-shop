import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../../shared/interfaces/product';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items = signal<CartItem[]>([]);

  cartItems = computed(() => this.items());
  cartCount = computed(() => this.items().reduce((acc, item) => acc + item.quantity, 0));
  cartTotal = computed(() => this.items().reduce((acc, item) => acc + item.product.price * item.quantity, 0));

  addToCart(product: Product): void {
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
