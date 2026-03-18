import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
//import { ErrorHandlerService } from '../services/error-handler.service';

export const ErrorInterceptor: HttpInterceptorFn = (req, next) => {
  //const errorHandler = inject(ErrorHandlerService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'An unknown error occurred';

      if (error.error instanceof ErrorEvent) {
        // Client-side / network error
        errorMessage = `Client Error: ${error.error.message}`;
      } else {
        // Server-side error
        switch (error.status) {
          case 400:
            errorMessage = `Bad Request: ${error.message}`;
            break;
          case 404:
            console.log(error);
            errorMessage = `Not Found: The requested resource does not exist`;
            break;
          case 500:
            errorMessage = `Internal Server Error: Please try again later`;
            break;
          case 503:
            errorMessage = `Service Unavailable: Server is temporarily down`;
            break;
          default:
            errorMessage = `Error ${error.status}: ${error.message}`;
        }
      }

      //errorHandler.handleError(errorMessage, error.status);
      return throwError(() => new Error(errorMessage));
    })
  );
};