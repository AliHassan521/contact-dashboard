import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../../models/contact.model';

@Component({
  selector: 'app-contact-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact-details.component.html',
  styleUrls: ['./contact-details.component.scss']
})
export class ContactDetailsComponent implements OnChanges {
  @Input() contact!: Contact;
  @Output() toggleGroup = new EventEmitter<{ id: number; group: string }>();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['contact']) {
      console.log('Contact details updated:', this.contact);
    }
  }

  toggle(group: string) {
    this.toggleGroup.emit({ id: this.contact.id, group });
  }

  isInGroup(group: string): boolean {
    return this.contact.groups.includes(group);
  }
}
