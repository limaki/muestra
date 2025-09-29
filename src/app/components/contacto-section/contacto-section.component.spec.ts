import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactoSectionComponent } from './contacto-section.component';

describe('ContactoSectionComponent', () => {
  let component: ContactoSectionComponent;
  let fixture: ComponentFixture<ContactoSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactoSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactoSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
