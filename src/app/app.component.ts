import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from './models/contact.model';
import { ContactListComponent } from './components/contact-list/contact-list.component';
import { ContactDetailsComponent } from './components/contact-details/contact-details.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ContactListComponent, ContactDetailsComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  contacts: Contact[] = [];
  selectedContact: Contact | null = null;
  currentFilter: string = 'All';
  filters = ['All', 'Favourites', 'Family', 'Friends', 'Classmates'];

  ngOnInit(): void {
    this.contacts = this.generateMockContacts();
  }

  generateMockContacts(): Contact[] {
    const groups = ['Favourites', 'Family', 'Friends', 'Classmates'];
    const mock: Contact[] = [];
    for (let i = 1; i <= 50; i++) {
      mock.push({
        id: i,
        name: `Contact ${i}`,
        phone: `0300-${1000000 + i}`,
        email: `contact${i}@mail.com`,
        gender: i % 2 === 0 ? 'Male' : 'Female',
        address: `Street ${i}, City`,
        groups: groups.filter(() => Math.random() > 0.6) // random groups
      });
    }
    return mock;
  }

  onFilterChange(filter: string) {
    this.currentFilter = filter;
    this.selectedContact = null;
  }

  onSelectContact(contact: Contact) {
    this.selectedContact = contact;
  }

  onToggleGroup(update: { id: number; group: string }) {
    const contact = this.contacts.find(c => c.id === update.id);
    if (!contact) return;

    if (contact.groups.includes(update.group)) {
      contact.groups = contact.groups.filter(g => g !== update.group);
    } else {
      contact.groups.push(update.group);
    }

    if (
      this.currentFilter !== 'All' &&
      !contact.groups.includes(this.currentFilter)
    ) {
      this.selectedContact = null;
    }
  }

  get filteredContacts(): Contact[] {
    if (this.currentFilter === 'All') return this.contacts;
    return this.contacts.filter(c => c.groups.includes(this.currentFilter));
  }
}
