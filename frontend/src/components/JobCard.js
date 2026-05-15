import Link from 'next/link';
import { MapPin, User, Clock, CheckCircle, AlertCircle, Wrench, Zap, Paintbrush, Hammer } from 'lucide-react';
import clsx from 'clsx';

const getCategoryIcon = (category) => {
  switch(category) {
    case 'Plumbing': return <Wrench className="w-4 h-4" />;
    case 'Electrical': return <Zap className="w-4 h-4" />;
    case 'Painting': return <Paintbrush className="w-4 h-4" />;
    case 'Joinery': return <Hammer className="w-4 h-4" />;
    default: return <AlertCircle className="w-4 h-4" />;
  }
};

const getStatusColor = (status) => {
  switch(status) {
    case 'Open': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    case 'In Progress': return 'bg-amber-100 text-amber-700 border-amber-200';
    case 'Closed': return 'bg-gray-100 text-gray-700 border-gray-200';
    default: return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

const getStatusIcon = (status) => {
  switch(status) {
    case 'Open': return <AlertCircle className="w-3.5 h-3.5 mr-1" />;
    case 'In Progress': return <Clock className="w-3.5 h-3.5 mr-1" />;
    case 'Closed': return <CheckCircle className="w-3.5 h-3.5 mr-1" />;
    default: return null;
  }
};

export default function JobCard({ job }) {
  const dateStr = new Date(job.createdAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });

  return (
    <Link href={`/jobs/${job._id}`} className="block group">
      <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-5 border border-slate-200 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col relative overflow-hidden">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            <span className="flex items-center text-xs font-semibold px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100">
              {getCategoryIcon(job.category)}
              <span className="ml-1.5">{job.category}</span>
            </span>
          </div>
          <span className={clsx("flex items-center text-xs font-semibold px-2.5 py-1 rounded-full border", getStatusColor(job.status))}>
            {getStatusIcon(job.status)}
            {job.status}
          </span>
        </div>
        
        <h3 className="text-xl font-extrabold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-1">{job.title}</h3>
        <p className="text-slate-700 text-sm mb-4 line-clamp-2 flex-grow">{job.description}</p>
        
        <div className="mt-auto pt-4 border-t border-slate-200 flex flex-col gap-2">
          <div className="flex items-center text-sm text-slate-800 font-medium">
            <MapPin className="w-4 h-4 mr-2 text-indigo-500" />
            <span className="truncate">{job.location}</span>
          </div>
          <div className="flex justify-between items-center mt-1">
            <div className="flex items-center text-sm text-slate-800 font-medium">
              <User className="w-4 h-4 mr-2 text-indigo-500" />
              <span className="truncate">{job.contactName}</span>
            </div>
            <span className="text-xs text-slate-600 font-medium">{dateStr}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
