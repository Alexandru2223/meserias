'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { RenovationRequest, RequestStatus } from '../../types';
import { RENOVATION_CATEGORIES } from '../../lib/constants';
import { formatDate, getStatusColor, getStatusLabel, getUrgencyColor, getUrgencyLabel, formatCurrency } from '../../lib/utils';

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

export default function RequestsList() {
  const [requests, setRequests] = useState<RenovationRequest[]>(mockRequests);
  const [filteredRequests, setFilteredRequests] = useState<RenovationRequest[]>(mockRequests);
  const [filters, setFilters] = useState({
    status: '',
    category: '',
    search: ''
  });

  useEffect(() => {
    let filtered = requests;

    if (filters.status) {
      filtered = filtered.filter(req => req.status === filters.status);
    }

    if (filters.category) {
      filtered = filtered.filter(req => req.category === filters.category);
    }

    if (filters.search) {
      filtered = filtered.filter(req => 
        req.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        req.description.toLowerCase().includes(filters.search.toLowerCase()) ||
        req.user.name.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    setFilteredRequests(filtered);
  }, [requests, filters]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setFilters({ status: '', category: '', search: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Cererile Mele</h1>
        <p className="text-gray-600">Gestionează și urmărește progresul cererilor tale de renovare</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Caută
            </label>
            <input
              type="text"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              placeholder="Caută în cereri..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Toate statusurile</option>
              <option value="draft">Ciornă</option>
              <option value="submitted">Trimisă</option>
              <option value="in-review">În revizuire</option>
              <option value="active">Activă</option>
              <option value="completed">Finalizată</option>
              <option value="cancelled">Anulată</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Categoria
            </label>
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Toate categoriile</option>
              {Object.values(RENOVATION_CATEGORIES).map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          
          <div className="flex items-end">
            <button
              onClick={clearFilters}
              className="w-full px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Șterge Filtrele
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="text-2xl font-bold text-blue-600">{requests.length}</div>
          <div className="text-sm text-gray-600">Total Cereri</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="text-2xl font-bold text-yellow-600">
            {requests.filter(r => r.status === 'submitted').length}
          </div>
          <div className="text-sm text-gray-600">În Așteptare</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="text-2xl font-bold text-green-600">
            {requests.filter(r => r.status === 'active').length}
          </div>
          <div className="text-sm text-gray-600">Active</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="text-2xl font-bold text-purple-600">
            {requests.filter(r => r.status === 'completed').length}
          </div>
          <div className="text-sm text-gray-600">Finalizate</div>
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {filteredRequests.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg mb-4">Nu s-au găsit cereri</div>
            <Link
              href="/request/new"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md"
            >
              Creează Prima Cerere
            </Link>
          </div>
        ) : (
          filteredRequests.map((request) => (
            <div key={request.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{request.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                      {getStatusLabel(request.status)}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-3 line-clamp-2">{request.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Categoria:</span>
                      <div className="font-medium">
                        {RENOVATION_CATEGORIES[request.category]?.icon} {RENOVATION_CATEGORIES[request.category]?.name}
                      </div>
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
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>Creată: {formatDate(request.createdAt)}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getUrgencyColor(request.timeline.urgency)}`}>
                        {getUrgencyLabel(request.timeline.urgency)}
                      </span>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Link
                        href={`/requests/${request.id}`}
                        className="text-blue-600 hover:text-blue-700 font-medium"
                      >
                        Vezi Detalii
                      </Link>
                      {request.status === 'submitted' && (
                        <button className="text-red-600 hover:text-red-700 font-medium">
                          Anulează
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Create New Request Button */}
      <div className="mt-8 text-center">
        <Link
          href="/request/new"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg"
        >
          Creează Cerere Nouă
        </Link>
      </div>
    </div>
  );
}
