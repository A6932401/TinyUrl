// src/app/Service/app-init.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';  // ✅ replaces toPromise()

@Injectable({
  providedIn: 'root'
})
export class AppInitService {

  private config: any = {};  // ✅ default empty object

  constructor(private http: HttpClient) {}

  async loadConfig(): Promise<void> {
    // ✅ lastValueFrom instead of deprecated toPromise()
    this.config = await lastValueFrom(
      this.http.get('/assets/appsettings.json')
    );
    console.log('✅ Config loaded:', this.config);
  }

  get apiUrl(): string {
    return this.config?.apiUrl ?? '';  // ✅ actually return config value
  }
}