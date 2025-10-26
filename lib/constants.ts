import { CategoryInfo, RenovationCategory } from '../types';

export const RENOVATION_CATEGORIES: Record<RenovationCategory, CategoryInfo> = {
  'bathroom': {
    id: 'bathroom',
    name: 'Baie',
    description: 'Renovare completă sau parțială a băii',
    icon: '🛁',
    averagePriceRange: { min: 5000, max: 25000, currency: 'RON' }
  },
  'kitchen': {
    id: 'kitchen',
    name: 'Bucătărie',
    description: 'Renovare bucătărie cu faianță, instalații și finisaje',
    icon: '🍳',
    averagePriceRange: { min: 8000, max: 40000, currency: 'RON' }
  },
  'living-room': {
    id: 'living-room',
    name: 'Living',
    description: 'Renovare living cu pardoseală, pereți și instalații',
    icon: '🛋️',
    averagePriceRange: { min: 3000, max: 15000, currency: 'RON' }
  },
  'bedroom': {
    id: 'bedroom',
    name: 'Dormitor',
    description: 'Renovare dormitor cu pardoseală, pereți și instalații',
    icon: '🛏️',
    averagePriceRange: { min: 2000, max: 12000, currency: 'RON' }
  },
  'basement': {
    id: 'basement',
    name: 'Subsol',
    description: 'Renovare și amenajare subsol',
    icon: '🏠',
    averagePriceRange: { min: 4000, max: 20000, currency: 'RON' }
  },
  'attic': {
    id: 'attic',
    name: 'Mansardă',
    description: 'Renovare și amenajare mansardă',
    icon: '🏠',
    averagePriceRange: { min: 6000, max: 30000, currency: 'RON' }
  },
  'exterior': {
    id: 'exterior',
    name: 'Exterior',
    description: 'Renovare fațadă și exterior',
    icon: '🏡',
    averagePriceRange: { min: 10000, max: 50000, currency: 'RON' }
  },
  'plumbing': {
    id: 'plumbing',
    name: 'Instalații sanitare',
    description: 'Instalații și reparații sanitare',
    icon: '🔧',
    averagePriceRange: { min: 1000, max: 8000, currency: 'RON' }
  },
  'electrical': {
    id: 'electrical',
    name: 'Instalații electrice',
    description: 'Instalații și reparații electrice',
    icon: '⚡',
    averagePriceRange: { min: 2000, max: 10000, currency: 'RON' }
  },
  'flooring': {
    id: 'flooring',
    name: 'Pardoseală',
    description: 'Înlocuire și montare pardoseală',
    icon: '🏗️',
    averagePriceRange: { min: 1500, max: 8000, currency: 'RON' }
  },
  'painting': {
    id: 'painting',
    name: 'Vopsitorie',
    description: 'Vopsitorie interioară și exterioară',
    icon: '🎨',
    averagePriceRange: { min: 800, max: 5000, currency: 'RON' }
  },
  'roofing': {
    id: 'roofing',
    name: 'Acoperiș',
    description: 'Reparații și înlocuire acoperiș',
    icon: '🏠',
    averagePriceRange: { min: 5000, max: 25000, currency: 'RON' }
  },
  'windows': {
    id: 'windows',
    name: 'Ferestre',
    description: 'Înlocuire și montare ferestre',
    icon: '🪟',
    averagePriceRange: { min: 2000, max: 12000, currency: 'RON' }
  },
  'doors': {
    id: 'doors',
    name: 'Uși',
    description: 'Înlocuire și montare uși',
    icon: '🚪',
    averagePriceRange: { min: 1000, max: 6000, currency: 'RON' }
  },
  'complete-renovation': {
    id: 'complete-renovation',
    name: 'Renovare completă',
    description: 'Renovare completă a locuinței',
    icon: '🏠',
    averagePriceRange: { min: 30000, max: 150000, currency: 'RON' }
  }
};

export const CITIES = [
  'București',
  'Cluj-Napoca',
  'Timișoara',
  'Iași',
  'Constanța',
  'Craiova',
  'Galați',
  'Ploiești',
  'Brașov',
  'Brăila',
  'Pitești',
  'Arad',
  'Sibiu',
  'Bacău',
  'Târgu Mureș',
  'Baia Mare',
  'Buzău',
  'Satu Mare',
  'Piatra Neamț',
  'Drobeta-Turnu Severin'
];

export const URGENCY_OPTIONS = [
  { value: 'low', label: 'Nu este urgent', description: 'Peste 3 luni' },
  { value: 'medium', label: 'Moderat', description: '1-3 luni' },
  { value: 'high', label: 'Urgent', description: 'Sub 1 lună' }
];

export const BUDGET_RANGES = [
  { min: 0, max: 5000, label: 'Sub 5.000 RON' },
  { min: 5000, max: 10000, label: '5.000 - 10.000 RON' },
  { min: 10000, max: 25000, label: '10.000 - 25.000 RON' },
  { min: 25000, max: 50000, label: '25.000 - 50.000 RON' },
  { min: 50000, max: 100000, label: '50.000 - 100.000 RON' },
  { min: 100000, max: Infinity, label: 'Peste 100.000 RON' }
];

export const FORM_STEPS = [
  { id: 'category', title: 'Tipul renovării', description: 'Alege categoria de renovare' },
  { id: 'details', title: 'Detalii', description: 'Descrie proiectul tău' },
  { id: 'budget', title: 'Buget', description: 'Stabilește bugetul' },
  { id: 'location', title: 'Locația', description: 'Unde se află proiectul' },
  { id: 'timeline', title: 'Cronogramă', description: 'Când vrei să începi' },
  { id: 'review', title: 'Verificare', description: 'Verifică și trimite cererea' }
];
