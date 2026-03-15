import { Component } from '@angular/core';
import { CardModule  } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import {ButtonModule} from 'primeng/button';
import {CheckboxModule} from 'primeng/checkbox'
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-urlhome',
  imports: [CardModule, InputTextModule ,FormsModule,CommonModule, ButtonModule, CheckboxModule],
  templateUrl: './urlhome.component.html',
  styleUrl: './urlhome.component.scss'
})
export class UrlhomeComponent {
  txtUrlValue: string = '';
  isPrivate: boolean = false;
  pizza: string[] = [];
  shortLink: string = 'linksnap.io/xH92jL';

copyLink() {
  navigator.clipboard.writeText(this.shortLink);
}

shareLink() {
  if (navigator.share) {
    navigator.share({ url: this.shortLink });
  }
}

  publicLinks = [
    {
      short: 'linksnap.io/marketing-2024',
      url: 'https://very-long-company-website.com/campaigns/winter-sa...',
      clicks: 1284,
      created: '2d ago'
    },
    {
      short: 'linksnap.io/portfolio-v3',
      url: 'https://behance.net/profiles/creative-designer-jdoe/collectio...',
      clicks: 456,
      created: '5d ago'
    },
    {
      short: 'linksnap.io/beta-access',
      url: 'https://docs.google.com/forms/d/e/1FAIpQLSfD8-28as9-1234...',
      clicks: 89,
      created: '1w ago'
    }
  ];

}
