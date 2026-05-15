"use client";

import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import api from '@/utils/api';
import toast from 'react-hot-toast';
import { ArrowLeft, MapPin, User, Clock, Trash2, Calendar, Mail } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function JobDetails() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const router = useRouter();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const { data } = await api.get(`/jobs/${id}`);
        setJob(data);
      } catch (error) {
        toast.error('Failed to load job details');
        router.push('/');
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchJob();
  }, [id, router]);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    try {
      const { data } = await api.patch(`/jobs/${id}`, { status: newStatus });
      setJob(data);
      toast.success('Status updated successfully');
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this job request?')) {
      try {
        await api.delete(`/jobs/${id}`);
        toast.success('Job deleted successfully');
        router.push('/');
      } catch (error) {
        toast.error('Failed to delete job');
      }
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 flex justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-12 bg-gray-200 rounded w-64 mb-4"></div>
          <div className="h-6 bg-gray-200 rounded w-96 mb-8"></div>
          <div className="h-64 bg-gray-200 rounded-2xl w-full max-w-2xl"></div>
        </div>
      </div>
    );
  }

  if (!job) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex justify-between items-center">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800 transition">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Board
        </Link>
        
        {user && (
          <button
            onClick={handleDelete}
            className="inline-flex items-center text-sm font-medium text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg transition"
          >
            <Trash2 className="w-4 h-4 mr-1.5" /> Delete Request
          </button>
        )}
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="px-6 py-8 sm:p-10 border-b border-gray-100">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                  {job.category}
                </span>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                  job.status === 'Open' ? 'bg-emerald-100 text-emerald-800' :
                  job.status === 'In Progress' ? 'bg-amber-100 text-amber-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {job.status}
                </span>
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900">{job.title}</h1>
            </div>
            
            {user && (
              <div className="flex flex-col gap-2 min-w-[200px]">
                <label className="text-sm font-medium text-gray-700">Update Status:</label>
                <select
                  value={job.status}
                  onChange={handleStatusChange}
                  className="block w-full pl-3 pr-10 py-2.5 text-base bg-white text-gray-900 border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-xl border shadow-sm"
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            )}
          </div>
          
          <div className="flex items-center text-sm text-gray-500 mt-4">
            <Calendar className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
            <p>Posted on {new Date(job.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="px-6 py-8 sm:p-10 bg-gray-50/30">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Description</h3>
          <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{job.description}</p>
        </div>

        <div className="px-6 py-8 sm:p-10 border-t border-gray-100">
          <h3 className="text-lg font-medium text-gray-900 mb-6">Contact & Location</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start">
              <MapPin className="h-6 w-6 text-indigo-500 mt-0.5" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">Service Location</p>
                <p className="text-sm text-gray-500 mt-1">{job.location}</p>
              </div>
            </div>
            <div className="flex items-start">
              <User className="h-6 w-6 text-indigo-500 mt-0.5" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">Contact Person</p>
                <p className="text-sm text-gray-500 mt-1">{job.contactName}</p>
              </div>
            </div>
            <div className="flex items-start">
              <Mail className="h-6 w-6 text-indigo-500 mt-0.5" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">Email Address</p>
                <a href={`mailto:${job.contactEmail}`} className="text-sm text-indigo-600 hover:text-indigo-500 mt-1 inline-block">
                  {job.contactEmail}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
