'use client';

import { ActivityFeed } from '@/components/ActivityFeed';
import { Calendar } from '@/components/Calendar';
import { GlobalSearch } from '@/components/GlobalSearch';
import { useState } from 'react';

export default function Home() {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100">
      <GlobalSearch />
      
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Mission Control</h1>
            <p className="text-sm text-zinc-500">OpenClaw Dashboard</p>
          </div>
          <button 
            onClick={() => setShowSearch(true)}
            className="px-4 py-2 bg-zinc-900 dark:bg-zinc-700 text-white rounded-lg text-sm hover:bg-zinc-800 transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Search ⌘K
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800">
            <ActivityFeed />
          </section>

          <section className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800">
            <Calendar />
          </section>
        </div>

        {/* Status Summary */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="p-4 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <div className="text-2xl font-bold text-green-600">3</div>
            <div className="text-sm text-zinc-500">Projects Complete</div>
          </div>
          <div className="p-4 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <div className="text-2xl font-bold text-blue-600">28</div>
            <div className="text-sm text-zinc-500">Stories Done</div>
          </div>
          <div className="p-4 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <div className="text-2xl font-bold text-yellow-600">1</div>
            <div className="text-sm text-zinc-500">Bug Investigating</div>
          </div>
        </div>
      </main>

      {showSearch && <div onClick={() => setShowSearch(false)}><GlobalSearch /></div>}
    </div>
  );
}
