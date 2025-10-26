'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { RENOVATION_CATEGORIES, CITIES, URGENCY_OPTIONS, BUDGET_RANGES, FORM_STEPS } from '../../../lib/constants';
import { RenovationCategory, RenovationRequest } from '../../../types';
import { generateRequestId } from '../../../lib/utils';

interface FormData {
  category: RenovationCategory | '';
  title: string;
  description: string;
  budget: {
    min: number;
    max: number;
    currency: 'RON' | 'EUR';
  };
  location: {
    city: string;
    address: string;
    postalCode: string;
  };
  timeline: {
    startDate: string;
    endDate: string;
    urgency: 'low' | 'medium' | 'high';
  };
  specifications: {
    area: number;
    rooms: number;
    floors: number;
    materials: string[];
    specialRequirements: string;
  };
  contact: {
    name: string;
    email: string;
    phone: string;
  };
}

export default function NewRequestForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    category: (searchParams.get('category') as RenovationCategory) || '',
    title: '',
    description: '',
    budget: { min: 0, max: 0, currency: 'RON' },
    location: { city: '', address: '', postalCode: '' },
    timeline: { startDate: '', endDate: '', urgency: 'medium' },
    specifications: { area: 0, rooms: 0, floors: 1, materials: [], specialRequirements: '' },
    contact: { name: '', email: '', phone: '' }
  });

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    searchParams.get('category') ? [searchParams.get('category') as string] : []
  );
  const [customWork, setCustomWork] = useState('');

  const handleNext = () => {
    if (currentStep < FORM_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulare trimitere cerere (în realitate ar fi o apelare API)
    const request: Partial<RenovationRequest> = {
      id: generateRequestId(),
      ...formData,
      category: formData.category as RenovationCategory,
      timeline: {
        ...formData.timeline,
        startDate: formData.timeline.startDate ? new Date(formData.timeline.startDate) : undefined,
        endDate: formData.timeline.endDate ? new Date(formData.timeline.endDate) : undefined,
      },
      status: 'submitted',
      createdAt: new Date(),
      updatedAt: new Date(),
      // Adăugăm informații despre selecțiile multiple și lucrările personalizate
      selectedCategories: selectedCategories,
      customWork: customWork,
    };

    console.log('Cerere trimisă:', request);
    
    // Redirect către pagina de confirmare sau lista de cereri
    router.push('/requests?success=true');
  };

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateNestedFormData = (parent: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [parent]: {
        ...(prev[parent as keyof FormData] as any),
        [field]: value
      }
    }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0: // Category
        return (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-4">
                Ce vrei să renovezi?
              </h2>
              <p className="text-gray-600 text-lg mb-4">Poți selecta mai multe opțiuni dacă vrei să renovezi mai multe zone</p>
              
              {/* Help Box */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6 max-w-2xl mx-auto">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-blue-900 mb-2">Flexibilitate maximă!</h3>
                    <p className="text-blue-800 text-sm leading-relaxed">
                      Selectează toate zonele pe care vrei să le renovezi. De exemplu, poți alege și "Baie" și "Bucătărie" 
                      dacă vrei să renovezi ambele. Sau alege "Altceva" dacă ai lucrări speciale care nu se încadrează în categoriile standard.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.values(RENOVATION_CATEGORIES).map((category, index) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    const newSelection = selectedCategories.includes(category.id)
                      ? selectedCategories.filter(id => id !== category.id)
                      : [...selectedCategories, category.id];
                    setSelectedCategories(newSelection);
                    updateFormData('category', newSelection[0] || '');
                  }}
                  className={`group relative p-6 rounded-2xl border-2 text-left transition-all duration-300 hover:scale-105 ${
                    selectedCategories.includes(category.id)
                      ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg'
                      : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {selectedCategories.includes(category.id) && (
                    <div className="absolute top-4 right-4 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                  
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                    {category.name}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">{category.description}</p>
                  
                  {/* Examples */}
                  <div className="mb-4">
                    <div className="text-xs font-semibold text-gray-500 mb-2">EXEMPLE DE LUCRĂRI:</div>
                    <div className="text-xs text-gray-600 space-y-1">
                      {category.id === 'complete-renovation' && (
                        <>
                          <div>• Demolare și reconstrucție</div>
                          <div>• Instalații electrice și sanitare</div>
                          <div>• Finisaje complete</div>
                        </>
                      )}
                      {category.id === 'bathroom' && (
                        <>
                          <div>• Faianță și gresie</div>
                          <div>• Instalații sanitare</div>
                          <div>• Vopsitorie și finisaje</div>
                        </>
                      )}
                      {category.id === 'kitchen' && (
                        <>
                          <div>• Faianță și gresie</div>
                          <div>• Instalații sanitare</div>
                          <div>• Vopsitorie și finisaje</div>
                        </>
                      )}
                      {category.id === 'living-room' && (
                        <>
                          <div>• Pardoseală și pereți</div>
                          <div>• Iluminat și instalații</div>
                          <div>• Vopsitorie și finisaje</div>
                        </>
                      )}
                      {category.id === 'bedroom' && (
                        <>
                          <div>• Pardoseală și pereți</div>
                          <div>• Iluminat și instalații</div>
                          <div>• Vopsitorie și finisaje</div>
                        </>
                      )}
                      {category.id === 'basement' && (
                        <>
                          <div>• Izolație și hidroizolație</div>
                          <div>• Instalații și utilități</div>
                          <div>• Finisaje și pardoseală</div>
                        </>
                      )}
                      {category.id === 'attic' && (
                        <>
                          <div>• Izolație termică</div>
                          <div>• Ferestre și iluminat</div>
                          <div>• Finisaje și pardoseală</div>
                        </>
                      )}
                      {category.id === 'exterior' && (
                        <>
                          <div>• Fațadă și zugrăvit</div>
                          <div>• Instalații exterioare</div>
                          <div>• Grădină și amenajări</div>
                        </>
                      )}
                      {category.id === 'electrical' && (
                        <>
                          <div>• Instalații electrice</div>
                          <div>• Tablouri electrice</div>
                          <div>• Iluminat</div>
                        </>
                      )}
                      {category.id === 'plumbing' && (
                        <>
                          <div>• Instalații sanitare</div>
                          <div>• Țevi și fitinguri</div>
                          <div>• Instalații de încălzire</div>
                        </>
                      )}
                      {category.id === 'flooring' && (
                        <>
                          <div>• Parchet și laminat</div>
                          <div>• Gresie și faianță</div>
                          <div>• Covoare și moquette</div>
                        </>
                      )}
                      {category.id === 'painting' && (
                        <>
                          <div>• Vopsitorie interioară</div>
                          <div>• Vopsitorie exterioară</div>
                          <div>• Preparare și finisaje</div>
                        </>
                      )}
                      {category.id === 'roofing' && (
                        <>
                          <div>• Reparații acoperiș</div>
                          <div>• Înlocuire țigle</div>
                          <div>• Izolație și hidroizolație</div>
                        </>
                      )}
                      {category.id === 'windows' && (
                        <>
                          <div>• Înlocuire ferestre</div>
                          <div>• Montare și izolație</div>
                          <div>• Accesorii și tratamente</div>
                        </>
                      )}
                      {category.id === 'doors' && (
                        <>
                          <div>• Înlocuire uși</div>
                          <div>• Montare și ajustări</div>
                          <div>• Accesorii și încuietori</div>
                        </>
                      )}
                      {category.id === 'other' && (
                        <>
                          <div>• Instalații speciale</div>
                          <div>• Lucrări personalizate</div>
                          <div>• Servicii diverse</div>
                        </>
                      )}
                    </div>
                  </div>
                  
                  {/* Pricing and Duration */}
                  <div className="space-y-3">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl p-3 text-center">
                      <div className="text-xs font-medium opacity-90 mb-1">PREȚ ESTIMAT</div>
                      <div className="text-sm font-bold">
                        {category.averagePriceRange.min.toLocaleString('ro-RO')} - {category.averagePriceRange.max.toLocaleString('ro-RO')} RON
                      </div>
                    </div>
                    
                    <div className="bg-gray-100 rounded-xl p-3 text-center">
                      <div className="text-xs font-medium text-gray-600 mb-1">DURATĂ ESTIMATĂ</div>
                      <div className="text-sm font-semibold text-gray-800">
                        {category.id === 'complete-renovation' ? '3-8 luni' :
                         category.id === 'bathroom' || category.id === 'kitchen' ? '2-4 săptămâni' :
                         category.id === 'living-room' || category.id === 'bedroom' ? '1-3 săptămâni' :
                         category.id === 'basement' || category.id === 'attic' ? '3-6 săptămâni' :
                         category.id === 'exterior' ? '2-6 săptămâni' :
                         category.id === 'roofing' ? '1-3 săptămâni' :
                         category.id === 'electrical' || category.id === 'plumbing' ? '1-2 săptămâni' :
                         category.id === 'flooring' || category.id === 'painting' ? '1-2 săptămâni' :
                         category.id === 'windows' || category.id === 'doors' ? '3-7 zile' :
                         '1-2 săptămâni'}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
              
              {/* Custom Work Option */}
              <button
                type="button"
                onClick={() => {
                  const newSelection = selectedCategories.includes('other')
                    ? selectedCategories.filter(id => id !== 'other')
                    : [...selectedCategories, 'other'];
                  setSelectedCategories(newSelection);
                }}
                className={`group relative p-6 rounded-2xl border-2 text-left transition-all duration-300 hover:scale-105 ${
                  selectedCategories.includes('other')
                    ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg'
                    : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
                }`}
              >
                {selectedCategories.includes('other') && (
                  <div className="absolute top-4 right-4 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
                
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  🔧
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                  Altele
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-3">
                  Ai lucrări speciale care nu se încadrează în categoriile standard? Descrie ce vrei să faci.
                </p>
                
                <div className="mb-4">
                  <div className="text-xs font-semibold text-gray-500 mb-2">EXEMPLE:</div>
                  <div className="text-xs text-gray-600 space-y-1">
                    <div>• Instalații de aer condiționat</div>
                    <div>• Sisteme de securitate</div>
                    <div>• Lucrări de zugrăvit speciale</div>
                    <div>• Instalații de încălzire</div>
                  </div>
                </div>
                
                {/* Pricing and Duration for Custom Work */}
                <div className="space-y-3">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl p-3 text-center">
                    <div className="text-xs font-medium opacity-90 mb-1">PREȚ ESTIMAT</div>
                    <div className="text-sm font-bold">
                      La cerere
                    </div>
                  </div>
                  
                  <div className="bg-gray-100 rounded-xl p-3 text-center">
                    <div className="text-xs font-medium text-gray-600 mb-1">DURATĂ ESTIMATĂ</div>
                    <div className="text-sm font-semibold text-gray-800">
                      Depinde de complexitate
                    </div>
                  </div>
                </div>
              </button>
            </div>
            
            {/* Custom Work Input */}
            {selectedCategories.includes('other') && (
              <div className="mt-6 p-6 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  <span className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Descrie lucrările speciale
                  </span>
                </label>
                <textarea
                  value={customWork}
                  onChange={(e) => setCustomWork(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 bg-white"
                  placeholder="ex: Instalare sistem de aer condiționat central, montare camere de supraveghere, lucrări de zugrăvit cu efecte speciale..."
                />
                <div className="mt-2 text-xs text-purple-600">
                  💡 Cu cât dai mai multe detalii, cu atât ofertele vor fi mai precise!
                </div>
              </div>
            )}
            
            {/* Selected Categories Summary */}
            {selectedCategories.length > 0 && (
              <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl">
                <div className="flex items-center mb-2">
                  <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm font-semibold text-green-800">Zonele selectate:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedCategories.map(categoryId => {
                    const category = Object.values(RENOVATION_CATEGORIES).find(c => c.id === categoryId);
                    return (
                      <span key={categoryId} className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                        {category ? category.name : 'Altceva'}
                        <button
                          onClick={() => {
                            const newSelection = selectedCategories.filter(id => id !== categoryId);
                            setSelectedCategories(newSelection);
                            updateFormData('category', newSelection[0] || '');
                          }}
                          className="ml-2 text-green-600 hover:text-green-800"
                        >
                          ×
                        </button>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        );

      case 1: // Details
        return (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-4">
                Detalii Proiect
              </h2>
              <p className="text-gray-600 text-lg mb-4">Descrie proiectul tău cu cât mai multe detalii</p>
              
              {/* Help Box */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6 max-w-2xl mx-auto">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-green-900 mb-2">Cum să descrii proiectul?</h3>
                    <p className="text-green-800 text-sm leading-relaxed">
                      Cu cât dai mai multe detalii, cu atât ofertele vor fi mai precise. Include informații despre stilul dorit, 
                      materialele preferate, culorile, dimensiunile exacte și orice cerințe speciale.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  <span className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    Titlul Proiectului
                    <div className="ml-2 group relative">
                      <svg className="w-4 h-4 text-gray-400 cursor-help" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap z-10">
                        Un titlu clar ajută meseriașii să înțeleagă rapid ce vrei să faci
                      </div>
                    </div>
                  </span>
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => updateFormData('title', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 text-gray-900 placeholder-gray-500 bg-white"
                  placeholder="ex: Renovare completă baie cu design modern"
                  required
                />
                <div className="mt-2 text-xs text-gray-500">
                  💡 Sugestii: "Renovare baie cu faianță albă", "Mobilă bucătărie modernă", "Instalații electrice complete"
                </div>
              </div>
              
              <div className="group">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  <span className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Descriere Detaliată
                  </span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => updateFormData('description', e.target.value)}
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 resize-none text-gray-900 placeholder-gray-500 bg-white"
                  placeholder="Descrie în detaliu ce vrei să faci, ce materiale preferi, ce stil vrei să obții..."
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    <span className="flex items-center">
                      <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      </svg>
                      Suprafață (mp)
                    </span>
                  </label>
                  <input
                    type="number"
                    value={formData.specifications.area}
                    onChange={(e) => updateNestedFormData('specifications', 'area', e.target.value ? parseInt(e.target.value) : '')}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 text-gray-900 placeholder-gray-500 bg-white"
                    placeholder="ex: 25"
                  />
                </div>
                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    <span className="flex items-center">
                      <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                      </svg>
                      Numărul de Camere
                    </span>
                  </label>
                  <input
                    type="number"
                    value={formData.specifications.rooms}
                    onChange={(e) => updateNestedFormData('specifications', 'rooms', e.target.value ? parseInt(e.target.value) : '')}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 text-gray-900 placeholder-gray-500 bg-white"
                    placeholder="ex: 2"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 2: // Budget
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Bugetul Proiectului</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Buget Minim (RON)
                </label>
                <input
                  type="number"
                  value={formData.budget.min}
                  onChange={(e) => updateNestedFormData('budget', 'min', e.target.value ? parseInt(e.target.value) : '')}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 text-gray-900 placeholder-gray-500 bg-white"
                  placeholder="ex: 5000"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Buget Maxim (RON)
                </label>
                <input
                  type="number"
                  value={formData.budget.max}
                  onChange={(e) => updateNestedFormData('budget', 'max', e.target.value ? parseInt(e.target.value) : '')}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 text-gray-900 placeholder-gray-500 bg-white"
                  placeholder="ex: 15000"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Moneda
              </label>
              <select
                value={formData.budget.currency}
                onChange={(e) => updateNestedFormData('budget', 'currency', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 text-gray-900 bg-white"
              >
                <option value="RON">RON (Lei)</option>
                <option value="EUR">EUR (Euro)</option>
              </select>
            </div>
          </div>
        );

      case 3: // Location
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Locația Proiectului</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Orașul
              </label>
              <select
                value={formData.location.city}
                onChange={(e) => updateNestedFormData('location', 'city', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 text-gray-900 bg-white"
                required
              >
                <option value="">Selectează orașul</option>
                {CITIES.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Adresa Completă
              </label>
              <input
                type="text"
                value={formData.location.address}
                onChange={(e) => updateNestedFormData('location', 'address', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 text-gray-900 bg-white"
                placeholder="ex: Strada Mihai Viteazu nr. 15, Sector 1"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cod Poștal (opțional)
              </label>
              <input
                type="text"
                value={formData.location.postalCode}
                onChange={(e) => updateNestedFormData('location', 'postalCode', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 text-gray-900 bg-white"
                placeholder="ex: 010101"
              />
            </div>
          </div>
        );

      case 4: // Timeline
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Cronograma Proiectului</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Urgența Proiectului
              </label>
              <div className="space-y-2">
                {URGENCY_OPTIONS.map((option) => (
                  <label key={option.value} className="flex items-center">
                    <input
                      type="radio"
                      name="urgency"
                      value={option.value}
                      checked={formData.timeline.urgency === option.value}
                      onChange={(e) => updateNestedFormData('timeline', 'urgency', e.target.value)}
                      className="mr-3 w-4 h-4 text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <div className="font-medium">{option.label}</div>
                      <div className="text-sm text-gray-600">{option.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data de Început Preferată
                </label>
                <input
                  type="date"
                  value={formData.timeline.startDate}
                  onChange={(e) => updateNestedFormData('timeline', 'startDate', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 text-gray-900 placeholder-gray-500 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data de Finalizare Preferată
                </label>
                <input
                  type="date"
                  value={formData.timeline.endDate}
                  onChange={(e) => updateNestedFormData('timeline', 'endDate', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 text-gray-900 placeholder-gray-500 bg-white"
                />
              </div>
            </div>
          </div>
        );

      case 5: // Contact & Review
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Date de Contact</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Numele Complet
                </label>
                <input
                  type="text"
                  value={formData.contact.name}
                  onChange={(e) => updateNestedFormData('contact', 'name', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 text-gray-900 placeholder-gray-500 bg-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.contact.email}
                  onChange={(e) => updateNestedFormData('contact', 'email', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 text-gray-900 placeholder-gray-500 bg-white"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Telefon
              </label>
              <input
                type="tel"
                value={formData.contact.phone}
                onChange={(e) => updateNestedFormData('contact', 'phone', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-blue-300 text-gray-900 bg-white"
                placeholder="ex: 0721234567"
                required
              />
            </div>
            
            {/* Review Section */}
            <div className="mt-8 p-6 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Rezumatul Cererii</h3>
              <div className="space-y-2 text-sm">
                <div><strong>Categoria:</strong> {formData.category ? RENOVATION_CATEGORIES[formData.category]?.name : 'Neselectat'}</div>
                <div><strong>Titlul:</strong> {formData.title}</div>
                <div><strong>Bugetul:</strong> {formData.budget.min.toLocaleString('ro-RO')} - {formData.budget.max.toLocaleString('ro-RO')} {formData.budget.currency}</div>
                <div><strong>Locația:</strong> {formData.location.city}, {formData.location.address}</div>
                <div><strong>Urgența:</strong> {URGENCY_OPTIONS.find(u => u.value === formData.timeline.urgency)?.label}</div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2 md:mb-4">
            Creează Cererea Ta
          </h1>
          <p className="text-base md:text-xl text-gray-600 px-4">Completează formularul pentru a primi oferte personalizate</p>
        </div>

        {/* Sticky Progress Bar */}
        <div className="sticky top-4 z-40 mb-12">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-white/30 p-4 md:p-6">
          {/* Desktop Progress */}
          <div className="hidden md:flex items-center justify-between mb-6">
            {FORM_STEPS.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center flex-1">
                <div className={`relative w-16 h-16 rounded-2xl flex items-center justify-center text-lg font-bold transition-all duration-500 mb-3 ${
                  index <= currentStep 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-xl scale-110' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {index < currentStep ? (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl animate-pulse"></div>
                      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </>
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>
                <div className="text-center">
                  <div className={`text-sm font-semibold transition-colors duration-300 mb-1 ${
                    index <= currentStep ? 'text-blue-600' : 'text-gray-600'
                  }`}>
                    {step.title}
                  </div>
                  <div className={`text-xs transition-colors duration-300 max-w-24 leading-tight ${
                    index <= currentStep ? 'text-blue-500' : 'text-gray-500'
                  }`}>
                    {step.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Mobile Progress */}
          <div className="md:hidden mb-4">
            <div className="flex items-center justify-between mb-3">
              {FORM_STEPS.map((step, index) => (
                <div key={step.id} className="flex flex-col items-center flex-1">
                  <div className={`relative w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 ${
                    index <= currentStep 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md' 
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {index < currentStep ? (
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span>{index + 1}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Current Step Info */}
            <div className="text-center">
              <div className="text-sm font-semibold text-gray-800">
                {FORM_STEPS[currentStep]?.title}
              </div>
            </div>
          </div>
          
          {/* Progress Line - Desktop Only */}
          <div className="hidden md:block relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gray-200 rounded-full"></div>
            <div 
              className="absolute top-0 left-0 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
              style={{ width: `${(currentStep / (FORM_STEPS.length - 1)) * 100}%` }}
            ></div>
          </div>
          
          </div>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="mb-32 md:mb-24">
          {renderStep()}
        </form>

        {/* Sticky Navigation Buttons */}
        <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-200/50 shadow-lg z-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center justify-between">
              {/* Progress Text */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xs">{currentStep + 1}</span>
                  </div>
                  <div className="text-sm font-semibold text-gray-800">
                    Pasul {currentStep + 1} din {FORM_STEPS.length}
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  {FORM_STEPS[currentStep]?.title}
                </div>
              </div>
              
              {/* Navigation Buttons */}
              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  className="group px-8 py-4 border-2 border-gray-300 rounded-2xl text-gray-700 hover:border-blue-500 hover:text-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 disabled:hover:scale-100"
                >
                  <svg className="inline-block mr-2 w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Înapoi
                </button>
                
                {currentStep < FORM_STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-2xl hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Următorul
                    <svg className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="group px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-2xl hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    <svg className="inline-block mr-2 w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    Trimite Cererea
                  </button>
                )}
              </div>
            </div>
            
            {/* Mobile Navigation */}
            <div className="md:hidden">
              {/* Progress Text */}
              <div className="text-center mb-4">
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xs">{currentStep + 1}</span>
                  </div>
                  <div className="text-sm font-semibold text-gray-800">
                    Pasul {currentStep + 1} din {FORM_STEPS.length}
                  </div>
                </div>
                <div className="text-xs text-gray-600 mt-1">
                  {FORM_STEPS[currentStep]?.title}
                </div>
              </div>
              
              {/* Navigation Buttons */}
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  className="flex-1 group px-4 py-3 border-2 border-gray-300 rounded-xl text-gray-700 hover:border-blue-500 hover:text-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 text-sm font-medium"
                >
                  <svg className="inline-block mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Înapoi
                </button>
                
                {currentStep < FORM_STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex-1 group px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium rounded-xl hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl text-sm"
                  >
                    Următorul
                    <svg className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="flex-1 group px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium rounded-xl hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl text-sm"
                  >
                    <svg className="inline-block mr-2 w-4 h-4 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    Trimite
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
