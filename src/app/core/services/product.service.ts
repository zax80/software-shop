import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { Product, ProductFormData } from '../../shared/interfaces/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/products';

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl).pipe(
      catchError(err => throwError(() => new Error(err.error?.message || 'Failed to load products')))
    );
  }

  getById(id: string): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`).pipe(
      catchError(err => throwError(() => new Error(err.error?.message || 'Product not found')))
    );
  }

  create(data: ProductFormData): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, data).pipe(
      catchError(err => throwError(() => new Error(err.error?.message || 'Failed to create product')))
    );
  }

  update(id: string, data: ProductFormData): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, data).pipe(
      catchError(err => throwError(() => new Error(err.error?.message || 'Failed to update product')))
    );
  }

  delete(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`).pipe(
      catchError(err => throwError(() => new Error(err.error?.message || 'Failed to delete product')))
    );
  }
}
