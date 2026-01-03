
export enum InterestLevel {
  Low = 'منخفض',
  Medium = 'متوسط',
  High = 'مرتفع'
}

export interface UserAccount {
  id: string;
  name: string;
  username: string;
  password: string;
  jobTitle: string;
  role: 'admin' | 'staff';
  permissions: {
    views: string[]; // ['entry', 'dashboard', 'stats', 'config', 'accounts']
    formTabs: string[]; // ['merchant', 'call', 'pricing']
  };
}

export interface SaleRecord {
  id: string;
  pageName: string;
  contactPerson: string;
  phone: string;
  city: string;
  address: string;
  accessMethod: string;
  infoProvider: string;
  contactSide: string;
  contactType: string;
  contactDate: string;
  interestLevel: InterestLevel | '';
  deliveryCompany: string;
  callSummary: string;
  priceWestBank: number;
  priceJerusalem: number;
  priceInland: number;
  actions: string;
  nextReminder: string;
  notes: string;
  merchantNotes: string;
  isAccountOpened: boolean;
  createdAt: number;
}

export type FieldType = 'dropdown' | 'text';

export interface FieldConfig {
  label: string;
  type: FieldType;
  options: string[];
}

export interface AppSettings {
  fields: {
    [key: string]: FieldConfig;
  };
  dashboardFilters: string[]; 
  dashboardColumns: string[]; 
  accounts: UserAccount[];
}

export type ViewType = 'entry' | 'dashboard' | 'stats' | 'config' | 'accounts';
