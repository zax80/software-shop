import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  return next(req).pipe(
    catchError(err => {
      switch (err.status) {
        case 401:
          router.navigate(['/login']);
          break;
        case 403:
          router.navigate(['/catalog']);
          break;
        case 404:
          router.navigate(['/not-found']);
          break;
        default:
          console.error('HTTP Error:', err);
          break;
      }
      return throwError(() => new Error(err.error?.message || 'Something went wrong'));
    })
  );
};