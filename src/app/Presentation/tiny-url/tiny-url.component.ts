import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import { TinyurlserviceService } from '../../Service/tinyurlservice.service';
import { NotificationService } from '../../Service/notification.service';


@Component({
  selector: 'app-tiny-url',
   imports: [CommonModule, ReactiveFormsModule, MatInputModule, MatButtonModule,MatIconModule,MatCheckboxModule,FormsModule], 
   providers: [TinyurlserviceService,NotificationService],
  templateUrl: './tiny-url.component.html',
  styleUrl: './tiny-url.component.scss'
})
export class TinyUrlComponent implements OnInit {

  constructor(private Service: TinyurlserviceService, private notificationService: NotificationService) 
    {
  
    }
    
  title = 'link-shortener';
  urlControl = new FormControl('', [Validators.required, Validators.pattern(/^(https?:\/\/)/)]);
  shortUrl = '';
  filtertext = '';
  
  isPrivate = false;
  publicLinks = [
    { id: '1', long: 'https://example.com/very-long-url-to-track-and-share', short: 'lnkshort.io/ABC',clickCount: 123, created: '2d ago' },
    { id: '2', long: 'https://portfolio.designer.com/project2', short: 'lnkshort.io/DEF',clickCount: 456, created: '1d ago' },
    { id: '3', long: 'https://google.com/search?q=links', short: 'lnkshort.io/GHI',clickCount: 789, created: '3d ago' },
    { id: '4', long: 'https://google.com/search?q=links', short: 'lnkshort.io/GHI',clickCount: 789, created: '3d ago' },
    { id: '5', long: 'https://google.com/search?q=links', short: 'lnkshort.io/GHI',clickCount: 789, created: '3d ago' },
    { id: '6', long: 'https://google.com/search?q=links', short: 'lnkshort.io/GHI',clickCount: 789, created: '3d ago' }
  ];
  filteredLinks = this.publicLinks;
ngOnInit(): void {
      this.Service.GetPublicLinks().subscribe({
      next: (data) => { 
        this.shortUrl = data.response.shortlink; 
        this.publicLinks = data.response.map((link: any) => ({ id: link.id, long: link.originallink, short: link.shortlink, clickCount: link.clickcount, created: link.duration }));
       
       this.filteredLinks = this.publicLinks;
      },
      error: (error ) => { console.error('Error fetching public links:', error);  }
    });
    }
  shortenUrl()  {
    if (this.urlControl.valid) {
      // Simulate shortening
      const saveLink = { originalUrl:this.urlControl.value, isPrivate: this.isPrivate };
      this.Service.SaveUrl(saveLink).subscribe({
      next: (data) => { 
        this.notificationService.success('URL saved successfully'); 
        console.log('URL saved:', data);
        this.shortUrl = data.response.shortlink; 
        if(!this.isPrivate)
        {
        this.publicLinks.push({ id: data.response.id, long: data.response.originallink, short: data.response.shortlink, clickCount: 0, created: data.response.duration});
        this.filteredLinks = this.publicLinks;
        }
        
      },
      error: (error ) => { this.notificationService.error('Error saving URL'); }
    });
      this.urlControl.reset();
    }
  }

  copyShortUrl(shortUrl: string) {
    navigator.clipboard.writeText(shortUrl);
  }
  clickLink(id: string, originalUrl: string) {
    this.Service.updateCount(Number(id) ).subscribe({
      next: (data) => {
        console.log('Link click updated:', data);
       window.open(originalUrl, '_blank');
      },
      error: (error) => {
        console.error('Error updating link click:', error);
      }
    });
  }
  DeleteLink(id: string,) {
    this.Service.deleteLink(Number(id)).subscribe({
      next: (data) => {
        console.log('Link deleted:', data);
        this.publicLinks = this.publicLinks.filter(link => link.id !== id);
        this.filteredLinks = this.publicLinks;
      },
      error: (error) => {
        console.error('Error deleting link:', error);
      }
    });
  }
  onFilterChange(event: any) {
    this.filtertext = event.target.value;
    this.filteredLinks = this.publicLinks.filter(link => (link.short.toLowerCase().includes(this.filtertext.toLowerCase())) || (link.long.toLowerCase().includes(this.filtertext.toLowerCase())));
  }
}
