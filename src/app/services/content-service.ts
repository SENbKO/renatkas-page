import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { CombinedResponse } from '../model/combined-response';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  http = inject(HttpClient);
  response = signal<null|CombinedResponse>(null);
  loading = signal<boolean>(true);


  requestContent(){
    this.loading.set(true);
    return this.http.get<CombinedResponse>('https://renatkas-backend.onrender.com/api/image').pipe(
      tap(val => {
          this.response.set(val);
        }
      )
    )
  }
}
