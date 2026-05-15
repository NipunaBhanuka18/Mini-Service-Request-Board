"use client";

import Link from 'next/link';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LogOut, User as UserIcon, PlusCircle, LayoutDashboard } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="sticky top-0 z-50 w-full bg-slate-900 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-indigo-400 hover:text-indigo-300 transition">
            <LayoutDashboard className="w-6 h-6" />
            <span className="text-white">ServiceBoard</span>
          </Link>
          
          <div className="flex items-center gap-4">
            {user && (
              <Link href="/jobs/new" className="flex items-center gap-2 text-sm font-medium text-white bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-full transition-all shadow-md hover:shadow-lg">
                <PlusCircle className="w-4 h-4" />
                <span className="hidden sm:inline">New Request</span>
              </Link>
            )}
            
            {user ? (
              <div className="flex items-center gap-4 border-l border-slate-700 pl-4 ml-2">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
                  <div className="bg-slate-800 p-1.5 rounded-full text-indigo-400 border border-slate-700">
                    <UserIcon className="w-4 h-4" />
                  </div>
                  <span className="hidden sm:inline">{user.name}</span>
                </div>
                <button 
                  onClick={logout}
                  className="flex items-center gap-1 text-sm font-medium text-red-400 hover:text-red-300 hover:bg-slate-800 px-3 py-1.5 rounded-md transition"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <Link href="/login" className="text-sm font-medium text-indigo-400 hover:text-indigo-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 rounded-full transition">
                Admin Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
