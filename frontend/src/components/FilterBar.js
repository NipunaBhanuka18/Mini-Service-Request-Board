"use client";

import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';

export default function FilterBar({ filters, setFilters, onSearch }) {
  const [searchInput, setSearchInput] = useState(filters.search || '');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch({ ...filters, search: searchInput });
  };

  const handleClear = () => {
    setSearchInput('');
    onSearch({ category: '', status: '', search: '' });
  };

  return (
    <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-slate-200 mb-8 w-full">
      <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row gap-4">
        
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl leading-5 bg-slate-50 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all shadow-inner"
            placeholder="Search by title or description..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>

        <div className="flex gap-4 items-center w-full md:w-auto">
          <div className="relative flex-grow md:flex-none">
            <select
              className="block w-full pl-3 pr-10 py-3 text-base text-slate-800 border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-xl appearance-none shadow-inner"
              value={filters.category}
              onChange={(e) => onSearch({ ...filters, category: e.target.value })}
            >
              <option value="">All Categories</option>
              <option value="Plumbing">Plumbing</option>
              <option value="Electrical">Electrical</option>
              <option value="Painting">Painting</option>
              <option value="Joinery">Joinery</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
              <SlidersHorizontal className="h-4 w-4" />
            </div>
          </div>

          <div className="relative flex-grow md:flex-none">
            <select
              className="block w-full pl-3 pr-10 py-3 text-base text-slate-800 border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-xl appearance-none shadow-inner"
              value={filters.status}
              onChange={(e) => onSearch({ ...filters, status: e.target.value })}
            >
              <option value="">All Statuses</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Closed">Closed</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
              <SlidersHorizontal className="h-4 w-4" />
            </div>
          </div>

          {(filters.search || filters.category || filters.status) && (
            <button
              type="button"
              onClick={handleClear}
              className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
              title="Clear filters"
            >
              <X className="h-5 w-5" />
            </button>
          )}

          <button
            type="submit"
            className="hidden md:block px-6 py-3 border border-transparent text-sm font-medium rounded-xl shadow-md text-white bg-indigo-500 hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
          >
            Search
          </button>
        </div>
      </form>
    </div>
  );
}
