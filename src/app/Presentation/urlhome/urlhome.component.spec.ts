import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UrlhomeComponent } from './urlhome.component';

describe('UrlhomeComponent', () => {
  let component: UrlhomeComponent;
  let fixture: ComponentFixture<UrlhomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UrlhomeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UrlhomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
