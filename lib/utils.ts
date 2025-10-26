import { RenovationRequest, Offer } from '../types';

export const formatCurrency = (amount: number, currency: 'RON' | 'EUR' = 'RON'): string => {
  return new Intl.NumberFormat('ro-RO', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('ro-RO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d);
};

export const formatDateTime = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('ro-RO', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
};

export const getRelativeTime = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - d.getTime()) / 1000);

  if (diffInSeconds < 60) return 'acum';
  if (diffInSeconds < 3600) return `acum ${Math.floor(diffInSeconds / 60)} min`;
  if (diffInSeconds < 86400) return `acum ${Math.floor(diffInSeconds / 3600)} ore`;
  if (diffInSeconds < 2592000) return `acum ${Math.floor(diffInSeconds / 86400)} zile`;
  
  return formatDate(d);
};

export const getStatusColor = (status: string): string => {
  const colors = {
    'draft': 'bg-gray-100 text-gray-800',
    'submitted': 'bg-blue-100 text-blue-800',
    'in-review': 'bg-yellow-100 text-yellow-800',
    'active': 'bg-green-100 text-green-800',
    'completed': 'bg-purple-100 text-purple-800',
    'cancelled': 'bg-red-100 text-red-800',
    'pending': 'bg-orange-100 text-orange-800',
    'accepted': 'bg-green-100 text-green-800',
    'rejected': 'bg-red-100 text-red-800',
    'expired': 'bg-gray-100 text-gray-800',
  };
  return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
};

export const getStatusLabel = (status: string): string => {
  const labels = {
    'draft': 'Ciornă',
    'submitted': 'Trimisă',
    'in-review': 'În revizuire',
    'active': 'Activă',
    'completed': 'Finalizată',
    'cancelled': 'Anulată',
    'pending': 'În așteptare',
    'accepted': 'Acceptată',
    'rejected': 'Respinsă',
    'expired': 'Expirată',
  };
  return labels[status as keyof typeof labels] || status;
};

export const getUrgencyColor = (urgency: string): string => {
  const colors = {
    'low': 'bg-green-100 text-green-800',
    'medium': 'bg-yellow-100 text-yellow-800',
    'high': 'bg-red-100 text-red-800',
  };
  return colors[urgency as keyof typeof colors] || 'bg-gray-100 text-gray-800';
};

export const getUrgencyLabel = (urgency: string): string => {
  const labels = {
    'low': 'Scăzută',
    'medium': 'Moderată',
    'high': 'Ridicată',
  };
  return labels[urgency as keyof typeof labels] || urgency;
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^(\+40|0)[0-9]{9}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const generateRequestId = (): string => {
  return `REQ-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const generateOfferId = (): string => {
  return `OFF-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const calculateEstimatedDuration = (category: string, area?: number): number => {
  const baseDurations: Record<string, number> = {
    'bathroom': 14,
    'kitchen': 21,
    'living-room': 10,
    'bedroom': 7,
    'basement': 30,
    'attic': 25,
    'exterior': 45,
    'plumbing': 3,
    'electrical': 5,
    'flooring': 7,
    'painting': 5,
    'roofing': 10,
    'windows': 3,
    'doors': 2,
    'complete-renovation': 90,
    'other': 14,
  };

  const baseDuration = baseDurations[category] || 14;
  
  if (area) {
    // Ajustează durata în funcție de suprafață
    const areaMultiplier = Math.max(1, area / 50); // 50mp = durata de bază
    return Math.ceil(baseDuration * areaMultiplier);
  }
  
  return baseDuration;
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};
