// src/pages/TalentsPage.jsx
// Talent discovery page with search and filters
import { useState, useEffect } from 'react';
import { TalentCard } from '../components/Common/TalentCard';
import { Input } from '../components/Common/Input';
import { Button } from '../components/Common/Button';
import { api } from '../services/api';
import { FaSearch, FaFilter } from 'react-icons/fa';

export default function TalentsPage() {
  const [talents, setTalents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    location: '',
    ageRange: { min: '', max: '' },
    skill: '',
  });
  const [searchTerm, setSearchTerm] = useState('');

  // Categories for filter
  const categories = ['Music', 'Dance', 'Art', 'Sports', 'Acting'];
  const locations = ['Zone 1', 'Zone 2', 'Zone 3', 'Zone 4'];

  // Fetch talents based on filters
  useEffect(() => {
    const fetchTalents = async () => {
      setLoading(true);
      try {
        // Build query parameters
        const params = new URLSearchParams();
        if (searchTerm) params.append('search', searchTerm);
        if (filters.category) params.append('category', filters.category.toLowerCase());
        if (filters.location) params.append('location', filters.location);
        if (filters.ageRange.min) params.append('minAge', filters.ageRange.min);
        if (filters.ageRange.max) params.append('maxAge', filters.ageRange.max);
        if (filters.skill) params.append('skill', filters.skill);

        const response = await api.talents.getAll(params.toString());
        setTalents(response.data);
      } catch (error) {
        console.error('Failed to fetch talents:', error);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(fetchTalents, 500);
    return () => clearTimeout(debounceTimer);
  }, [searchTerm, filters]);

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const handleAgeRangeChange = (type, value) => {
    setFilters({
      ...filters,
      ageRange: { ...filters.ageRange, [type]: value },
    });
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      location: '',
      ageRange: { min: '', max: '' },
      skill: '',
    });
    setSearchTerm('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">
          Discover Talented Youth
        </h1>
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="md:hidden"
        >
          <FaFilter className="mr-2" />
          Filters
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Input
          type="text"
          placeholder="Search by name, skill, or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
      </div>

      {/* Filters Panel */}
      <div className={`grid md:grid-cols-4 gap-4 ${showFilters ? 'block' : 'hidden md:grid'}`}>
        <select
          value={filters.category}
          onChange={(e) => handleFilterChange('category', e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          value={filters.location}
          onChange={(e) => handleFilterChange('location', e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
        >
          <option value="">All Locations</option>
          {locations.map(loc => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>

        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min Age"
            value={filters.ageRange.min}
            onChange={(e) => handleAgeRangeChange('min', e.target.value)}
            className="w-1/2 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
          />
          <input
            type="number"
            placeholder="Max Age"
            value={filters.ageRange.max}
            onChange={(e) => handleAgeRangeChange('max', e.target.value)}
            className="w-1/2 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#87B6BC]"
          />
        </div>

        <Input
          type="text"
          placeholder="Skill (e.g., Singing)"
          value={filters.skill}
          onChange={(e) => handleFilterChange('skill', e.target.value)}
        />
      </div>

      {/* Clear Filters Button */}
      {(searchTerm || filters.category || filters.location || filters.skill || filters.ageRange.min || filters.ageRange.max) && (
        <div className="flex justify-end">
          <Button variant="outline" onClick={clearFilters} size="sm">
            Clear Filters
          </Button>
        </div>
      )}

      {/* Results */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#B35656] border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Loading talents...</p>
        </div>
      ) : talents.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {talents.map(talent => (
            <TalentCard key={talent.id} talent={talent} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500 text-lg">No talents found matching your criteria.</p>
          <button
            onClick={clearFilters}
            className="mt-4 text-[#B35656] hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}