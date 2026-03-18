import { Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { Observable } from 'rxjs/internal/Observable';
import { AppInitService } from './app-init.service';

@Injectable({
  providedIn: 'root',
})
export class TinyurlserviceService {

  apiLink = '';
  constructor(private httpService: HttpService, appInitService: AppInitService) 
  {
    this.apiLink=  appInitService.apiUrl + 'link'
  }
  SaveUrl(input : any): Observable<any> {    
  return this.httpService.post<any>(this.apiLink, input );
}

 GetPublicLinks(): Observable<any> {    
  return this.httpService.get<any>(this.apiLink );
}
updateCount(id: number): Observable<any> {    
  return this.httpService.put<any>(this.apiLink + `?id=${id}`, {});
}

deleteLink(id: number): Observable<any> {    
  return this.httpService.delete<any>(this.apiLink + `?id=${id}`);
}

  
}
