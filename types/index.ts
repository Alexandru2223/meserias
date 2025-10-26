// Tipuri pentru aplicația de renovări

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'client' | 'admin' | 'contractor';
  createdAt: Date;
  updatedAt: Date;
}

export interface RenovationRequest {
  id: string;
  userId: string;
  user: User;
  title: string;
  description: string;
  category: RenovationCategory;
  selectedCategories?: string[]; // Categoriile selectate (pentru selecție multiplă)
  customWork?: string; // Lucrări personalizate
  budget: {
    min: number;
    max: number;
    currency: 'RON' | 'EUR';
  };
  location: {
    city: string;
    address: string;
    postalCode?: string;
  };
  timeline: {
    startDate?: Date;
    endDate?: Date;
    urgency: 'low' | 'medium' | 'high';
  };
  specifications: {
    area?: number; // în metri pătrați
    rooms?: number;
    floors?: number;
    materials?: string[];
    specialRequirements?: string;
  };
  attachments: string[]; // URLs pentru imagini/documente
  status: RequestStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface Offer {
  id: string;
  requestId: string;
  request: RenovationRequest;
  contractorId: string;
  contractor: User;
  price: {
    amount: number;
    currency: 'RON' | 'EUR';
    includesVAT: boolean;
  };
  timeline: {
    estimatedStart: Date;
    estimatedDuration: number; // în zile
    milestones?: string[];
  };
  description: string;
  materials: {
    included: string[];
    excluded: string[];
    notes?: string;
  };
  warranty: {
    duration: number; // în luni
    description: string;
  };
  status: OfferStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type RenovationCategory = 
  | 'bathroom'
  | 'kitchen'
  | 'living-room'
  | 'bedroom'
  | 'basement'
  | 'attic'
  | 'exterior'
  | 'plumbing'
  | 'electrical'
  | 'flooring'
  | 'painting'
  | 'roofing'
  | 'windows'
  | 'doors'
  | 'complete-renovation';

export type RequestStatus = 
  | 'draft'
  | 'submitted'
  | 'in-review'
  | 'active'
  | 'completed'
  | 'cancelled';

export type OfferStatus = 
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'expired';

export interface CategoryInfo {
  id: RenovationCategory;
  name: string;
  description: string;
  icon: string;
  averagePriceRange: {
    min: number;
    max: number;
    currency: 'RON';
  };
}

export interface DashboardStats {
  totalRequests: number;
  pendingRequests: number;
  activeOffers: number;
  completedProjects: number;
  averageResponseTime: number; // în ore
}

export interface FilterOptions {
  category?: RenovationCategory[];
  status?: RequestStatus[];
  budgetRange?: {
    min: number;
    max: number;
  };
  location?: string[];
  dateRange?: {
    start: Date;
    end: Date;
  };
}
