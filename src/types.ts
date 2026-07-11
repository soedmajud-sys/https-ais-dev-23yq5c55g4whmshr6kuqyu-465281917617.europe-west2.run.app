export type PropertyType = 'rent' | 'sale';
export type PropertyCategory = 'apartment' | 'villa' | 'building' | 'land' | 'commercial';

export interface Property {
  id: string;
  title: string;
  description: string;
  type: PropertyType;
  category: PropertyCategory;
  price: number;
  pricePeriod?: string; // e.g. "سنوياً", "شهرياً", ""
  location: string;
  city: string;
  area: number; // in sqm
  rooms?: number;
  bathrooms?: number;
  images: string[];
  features: string[];
  isApproved: boolean;
  createdAt: string;
  ownerName?: string;
  ownerPhone?: string;
}

export type ContractRequestType = 'ejar' | 'sale_doc';
export type ContractStatus = 'pending' | 'verified' | 'completed' | 'rejected';

export interface ContractRequest {
  id: string;
  contractType: ContractRequestType;
  status: ContractStatus;
  firstPartyName: string; // Landlord or Seller
  firstPartyId: string;   // National ID
  firstPartyPhone: string;
  secondPartyName: string; // Tenant or Buyer
  secondPartyId: string;   // National ID
  secondPartyPhone: string;
  propertyDetails: string;
  price: number;
  startDate?: string;
  durationMonths?: number;
  notes?: string;
  createdAt: string;
}

export interface Inquiry {
  id: string;
  propertyId?: string;
  propertyName?: string;
  name: string;
  phone: string;
  message: string;
  createdAt: string;
  status: 'unread' | 'contacted';
}
