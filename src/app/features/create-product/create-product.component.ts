import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-create-product',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './create-product.component.html',
  styleUrl: './create-product.component.css'
})
export class CreateProductComponent {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private router = inject(Router);

  error = '';
  isLoading = false;

  productForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    price: [null, [Validators.required, Validators.min(0)]],
    category: ['', Validators.required],
    imageUrl: ['', Validators.required]
  });

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.error = '';

    this.productService.create(this.productForm.value).subscribe({
      next: (product) => {
        this.isLoading = false;
        this.router.navigate(['/catalog', product._id]);
      },
      error: (err) => {
        this.isLoading = false;
        this.error = 'Failed to create product. Please try again.';
      }
    });
  }
}
