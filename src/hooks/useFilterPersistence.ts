import { useState, useEffect } from 'react';
import { Project } from './useProjects';

interface FilterState {
  searchQuery: string;
  statusFilter: Project['status'] | 'all';
}

const FILTER_STORAGE_KEY = 'workstream_filters';

export function useFilterPersistence(defaultFilters: FilterState) {
  // Initialize state from localStorage or use defaults
  const [filters, setFilters] = useState<FilterState>(() => {
    const savedFilters = localStorage.getItem(FILTER_STORAGE_KEY);
    return savedFilters ? JSON.parse(savedFilters) : defaultFilters;
  });

  // Save filters to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(filters));
  }, [filters]);

  const updateFilters = (newFilters: Partial<FilterState>) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters
    }));
  };

  return {
    filters,
    updateFilters,
    setSearchQuery: (query: string) => updateFilters({ searchQuery: query }),
    setStatusFilter: (status: Project['status'] | 'all') => updateFilters({ statusFilter: status })
  };
}