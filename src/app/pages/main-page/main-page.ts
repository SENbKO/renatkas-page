import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService } from '../../services/content-service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-main-page',
  imports: [CommonModule, MatProgressSpinnerModule],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css'
})
export class MainPage {
  contentService = inject(ContentService);

  url = 'http://localhost:8080/api/chat'
  response = this.contentService.response;
  loading = this.contentService.loading;

  ngOnInit(){
    this.loading.set(false);
  }

  requestImageAWS(){
    this.contentService.requestContent()
    .subscribe({
      complete: () =>{
        this.loading.set(false);
      }
    })
    
  }



}
