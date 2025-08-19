export interface Contact {
  id: number;
  name: string;
  phone: string;
  email: string;
  gender: 'Male' | 'Female';
  address: string;
  groups: string[];
}
