'use client';

import { useState, useEffect } from 'react';
import { RenovationRequest, Offer, RequestStatus, OfferStatus } from '../../types';
import { RENOVATION_CATEGORIES } from '../../lib/constants';
import { formatDate, getStatusColor, getStatusLabel, formatCurrency, getRelativeTime } from '../../lib/utils';

// Mock data pentru demonstrație
const mockRequests: RenovationRequest[] = [
  {
    id: 'REQ-001',
    userId: 'user-1',
    user: {
      id: 'user-1',
      name: 'Ion Popescu',
      email: 'ion.popescu@email.com',
      phone: '0721234567',
      role: 'client',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    title: 'Renovare completă baie',
    description: 'Vreau să renovez complet baia din apartament. Trebuie înlocuită toată faianța, chiuveta, cada și instalațiile sanitare.',
    category: 'bathroom',
    budget: { min: 8000, max: 15000, currency: 'RON' },
    location: {
      city: 'București',
      address: 'Strada Mihai Viteazu nr. 15, Sector 1',
      postalCode: '010101'
    },
    timeline: {
      startDate: new Date('2024-02-01'),
      endDate: new Date('2024-02-15'),
      urgency: 'medium'
    },
    specifications: {
      area: 6,
      rooms: 1,
      floors: 1,
      materials: ['faianță', 'chiuvetă', 'cadă'],
      specialRequirements: 'Instalații noi, izolație termică'
    },
    attachments: [],
    status: 'submitted',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: 'REQ-002',
    userId: 'user-2',
    user: {
      id: 'user-2',
      name: 'Maria Ionescu',
      email: 'maria.ionescu@email.com',
      phone: '0722345678',
      role: 'client',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    title: 'Renovare bucătărie',
    description: 'Renovare completă bucătărie cu mobilier nou și electrocasnice moderne.',
    category: 'kitchen',
    budget: { min: 15000, max: 30000, currency: 'RON' },
    location: {
      city: 'Cluj-Napoca',
      address: 'Strada Avram Iancu nr. 25',
      postalCode: '400001'
    },
    timeline: {
      startDate: new Date('2024-03-01'),
      endDate: new Date('2024-03-30'),
      urgency: 'low'
    },
    specifications: {
      area: 12,
      rooms: 1,
      floors: 1,
      materials: ['mobilier', 'electrocasnice'],
      specialRequirements: 'Design modern, funcționalitate maximă'
    },
    attachments: [],
    status: 'in-review',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-12'),
  },
];

const mockOffers: Offer[] = [
  {
    id: 'OFF-001',
    requestId: 'REQ-001',
    request: mockRequests[0],
    contractorId: 'contractor-1',
    contractor: {
      id: 'contractor-1',
      name: 'Construct SRL',
      email: 'contact@construct.ro',
      phone: '0723456789',
      role: 'contractor',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    price: {
      amount: 12000,
      currency: 'RON',
      includesVAT: true
    },
    timeline: {
      estimatedStart: new Date('2024-02-05'),
      estimatedDuration: 14,
      milestones: ['Demolare', 'Instalații', 'Faianță', 'Finisaje']
    },
    description: 'Ofertă completă pentru renovarea băii cu materiale de calitate și garanție 2 ani.',
    materials: {
      included: ['Faianță premium', 'Chiuvetă și cada', 'Instalații sanitare'],
      excluded: ['Electrocasnice', 'Accesorii decorative'],
      notes: 'Materialele sunt incluse în preț'
    },
    warranty: {
      duration: 24,
      description: 'Garanție 2 ani pentru toate lucrările efectuate'
    },
    status: 'pending',
    createdAt: new Date('2024-01-16'),
    updatedAt: new Date('2024-01-16'),
  },
];

export default function AdminDashboard() {
  const [requests, setRequests] = useState<RenovationRequest[]>(mockRequests);
  const [offers, setOffers] = useState<Offer[]>(mockOffers);
  const [activeTab, setActiveTab] = useState<'requests' | 'offers'>('requests');
  const [selectedRequest, setSelectedRequest] = useState<RenovationRequest | null>(null);
  const [showOfferModal, setShowOfferModal] = useState(false);

  const stats = {
    totalRequests: requests.length,
    pendingRequests: requests.filter(r => r.status === 'submitted').length,
    activeRequests: requests.filter(r => r.status === 'active').length,
    completedRequests: requests.filter(r => r.status === 'completed').length,
    totalOffers: offers.length,
    pendingOffers: offers.filter(o => o.status === 'pending').length,
  };

  const handleStatusChange = (requestId: string, newStatus: RequestStatus) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: newStatus, updatedAt: new Date() } : req
    ));
  };

  const handleOfferStatusChange = (offerId: string, newStatus: OfferStatus) => {
    setOffers(prev => prev.map(offer => 
      offer.id === offerId ? { ...offer, status: newStatus, updatedAt: new Date() } : offer
    ));
  };

  const createOffer = (requestId: string) => {
    const request = requests.find(r => r.id === requestId);
    if (request) {
      setSelectedRequest(request);
      setShowOfferModal(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Panou Admin</h1>
        <p className="text-gray-600">Gestionează cererile și ofertele de renovări</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{stats.totalRequests}</div>
              <div className="text-sm text-gray-600">Total Cereri</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{stats.pendingRequests}</div>
              <div className="text-sm text-gray-600">În Așteptare</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{stats.activeRequests}</div>
              <div className="text-sm text-gray-600">Active</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{stats.completedRequests}</div>
              <div className="text-sm text-gray-600">Finalizate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('requests')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'requests'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Cereri ({stats.totalRequests})
            </button>
            <button
              onClick={() => setActiveTab('offers')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'offers'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Oferte ({stats.totalOffers})
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'requests' ? (
            <div className="space-y-4">
              {requests.map((request) => (
                <div key={request.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{request.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                          {getStatusLabel(request.status)}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 mb-3">{request.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">
                        <div>
                          <span className="text-gray-500">Client:</span>
                          <div className="font-medium">{request.user.name}</div>
                          <div className="text-gray-500">{request.user.email}</div>
                        </div>
                        <div>
                          <span className="text-gray-500">Buget:</span>
                          <div className="font-medium">
                            {formatCurrency(request.budget.min)} - {formatCurrency(request.budget.max)}
                          </div>
                        </div>
                        <div>
                          <span className="text-gray-500">Locația:</span>
                          <div className="font-medium">{request.location.city}</div>
                        </div>
                      </div>
                      
                      <div className="text-sm text-gray-500">
                        Creată: {formatDate(request.createdAt)} ({getRelativeTime(request.createdAt)})
                      </div>
                    </div>
                    
                    <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-col space-y-2">
                      <select
                        value={request.status}
                        onChange={(e) => handleStatusChange(request.id, e.target.value as RequestStatus)}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="submitted">Trimisă</option>
                        <option value="in-review">În revizuire</option>
                        <option value="active">Activă</option>
                        <option value="completed">Finalizată</option>
                        <option value="cancelled">Anulată</option>
                      </select>
                      
                      <button
                        onClick={() => createOffer(request.id)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm"
                      >
                        Creează Ofertă
                      </button>
                      
                      <button className="text-gray-600 hover:text-gray-800 text-sm">
                        Vezi Detalii
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {offers.map((offer) => (
                <div key={offer.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          Ofertă pentru: {offer.request.title}
                        </h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(offer.status)}`}>
                          {getStatusLabel(offer.status)}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 mb-3">{offer.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">
                        <div>
                          <span className="text-gray-500">Contractor:</span>
                          <div className="font-medium">{offer.contractor.name}</div>
                          <div className="text-gray-500">{offer.contractor.email}</div>
                        </div>
                        <div>
                          <span className="text-gray-500">Preț:</span>
                          <div className="font-medium text-lg text-green-600">
                            {formatCurrency(offer.price.amount)}
                          </div>
                        </div>
                        <div>
                          <span className="text-gray-500">Durată:</span>
                          <div className="font-medium">{offer.timeline.estimatedDuration} zile</div>
                        </div>
                      </div>
                      
                      <div className="text-sm text-gray-500">
                        Creată: {formatDate(offer.createdAt)} ({getRelativeTime(offer.createdAt)})
                      </div>
                    </div>
                    
                    <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-col space-y-2">
                      <select
                        value={offer.status}
                        onChange={(e) => handleOfferStatusChange(offer.id, e.target.value as OfferStatus)}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="pending">În așteptare</option>
                        <option value="accepted">Acceptată</option>
                        <option value="rejected">Respinsă</option>
                        <option value="expired">Expirată</option>
                      </select>
                      
                      <button className="text-gray-600 hover:text-gray-800 text-sm">
                        Vezi Detalii
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Offer Modal */}
      {showOfferModal && selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">
                  Creează Ofertă pentru: {selectedRequest.title}
                </h2>
                <button
                  onClick={() => setShowOfferModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prețul Ofertei (RON)
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="ex: 12000"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Durata Estimată (zile)
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="ex: 14"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descrierea Ofertei
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Descrie detaliile ofertei..."
                  />
                </div>
                
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowOfferModal(false)}
                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                  >
                    Anulează
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                    Trimite Oferta
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
