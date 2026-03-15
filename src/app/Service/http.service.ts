import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class HttpService {
  constructor(private http: HttpClient) {}

  /** GET — fetch all resources */
  get<T>(url: string): Observable<T> {
    return this.http.get<T>(url);
  }

  /** GET — fetch with query params, e.g. ?userId=1&_limit=5 */
  getWithParams<T>(url: string, queryParams: Record<string, string | number>): Observable<T> {
    let params = new HttpParams();
    Object.entries(queryParams).forEach(([key, value]) => {
      params = params.set(key, String(value));
    });
    return this.http.get<T>(url, { params });
  }

  /** POST — create a new resource */
  post<T>(url: string, body: any): Observable<T> {
    console.log('Saving URL:', body);
    return this.http.post<T>(url, body);
  }

  /** PUT — replace an existing resource */
  put<T>(url: string, body: unknown): Observable<T> {
    return this.http.put<T>(url, body);
  }

  /** DELETE — remove a resource by id */
  delete<T>(url: string): Observable<T> {
    return this.http.delete<T>(url);
  }
}