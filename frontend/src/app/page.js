"use client";

import { useState, useEffect } from 'react';
import api from '@/utils/api';
import JobCard from '@/components/JobCard';
import FilterBar from '@/components/FilterBar';
import toast from 'react-hot-toast';
import { Loader2, FileX2 } from 'lucide-react';

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: '', status: '', search: '' });

  const fetchJobs = async (currentFilters) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (currentFilters.category) params.append('category', currentFilters.category);
      if (currentFilters.status) params.append('status', currentFilters.status);
      if (currentFilters.search) params.append('search', currentFilters.search);
      
      const { data } = await api.get(`/jobs?${params.toString()}`);
      setJobs(data);
    } catch (error) {
      toast.error('Failed to load jobs. The server might be waking up.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs(filters);
  }, [filters.category, filters.status]);

  const handleSearch = (newFilters) => {
    setFilters(newFilters);
    fetchJobs(newFilters);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Service Requests</h1>
          <p className="mt-1 text-gray-500">Manage and track your service operations seamlessly.</p>
        </div>
      </div>

      <FilterBar filters={filters} setFilters={setFilters} onSearch={handleSearch} />

      {loading ? (
        <div className="flex flex-col justify-center items-center h-64 text-gray-400">
          <Loader2 className="w-10 h-10 animate-spin text-indigo-500 mb-4" />
          <p>Loading jobs... Please wait if the server is waking up.</p>
        </div>
      ) : jobs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {jobs.map(job => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center h-64 text-gray-400 bg-white rounded-2xl border border-gray-100 border-dashed">
          <FileX2 className="w-16 h-16 text-gray-300 mb-4" />
          <p className="text-lg font-medium text-gray-600">No requests found</p>
          <p className="text-sm">Try adjusting your filters or search terms.</p>
        </div>
      )}
    </div>
  );
}
