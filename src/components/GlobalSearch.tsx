'use client';

import { useState, useEffect } from 'react';

interface SearchItem {
  _id: string;
  title: string;
  content: string;
  entityType: string;
  source?: string;
}

// Mock search results
const mockSearchResults: SearchItem[] = [
  { _id: '1', title: 'Mission Control Dashboard', content: 'NextJS dashboard with Activity Feed, Calendar, and Global Search components', entityType: 'project', source: 'GitHub' },
  { _id: '2', title: 'Glass Bowl MVP', content: 'PixiJS visualization for Antfarm workflows with real-time database rendering', entityType: 'project', source: 'GitHub' },
  { _id: '3', title: 'Agent Session Spawn Bug', content: 'Steps claimed but agent sessions never start executing - root cause investigation', entityType: 'memory', source: 'Memory' },
  { _id: '4', title: 'Handoff Fix', content: 'Step timing instrumentation with claimed_at, started_at, completed_at columns', entityType: 'task', source: 'Antfarm' },
];

export function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchItem[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    // Simulate search
    if (query.length > 2) {
      const filtered = mockSearchResults.filter(
        (item) => 
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.content.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query]);

  if (!isOpen) return null;

  const grouped = results.reduce((acc, item) => {
    if (!acc[item.entityType]) acc[item.entityType] = [];
    acc[item.entityType].push(item);
    return acc;
  }, {} as Record<string, SearchItem[]>);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-start justify-center pt-[15vh] p-4 z-50">
      <div className="w-full max-w-2xl bg-white dark:bg-zinc-800 rounded-lg shadow-2xl overflow-hidden">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-700">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, memories, tasks..."
              className="flex-1 bg-transparent outline-none text-zinc-900 dark:text-zinc-100"
            />
            <span className="text-xs text-zinc-400 px-2 py-1 bg-zinc-100 dark:bg-zinc-700 rounded">⌘K</span>
          </div>
        </div>

        <div className="max-h-[50vh] overflow-y-auto">
          {query.length > 2 && results.length === 0 && (
            <p className="p-4 text-zinc-500 text-center">No results found</p>
          )}

          {Object.entries(grouped).map(([type, items]) => (
            <div key={type}>
              <h3 className="px-4 py-2 text-xs font-semibold text-zinc-500 bg-zinc-50 dark:bg-zinc-900 uppercase">
                {type}
              </h3>
              {items.map((item) => (
                <div
                  key={item._id}
                  className="px-4 py-3 hover:bg-zinc-100 dark:hover:bg-zinc-700 cursor-pointer border-l-4 border-transparent hover:border-blue-500"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-lg">{getIcon(type)}</span>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm text-zinc-900 dark:text-zinc-100 truncate">{item.title}</h4>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">{item.content}</p>
                      {item.source && (
                        <span className="text-xs text-zinc-400">{item.source}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="p-2 border-t border-zinc-200 dark:border-zinc-700 text-xs text-zinc-500 flex justify-between">
          <div className="flex gap-4">
            <span>↑↓ navigate</span>
            <span>↵ select</span>
            <span>esc close</span>
          </div>
          <span>{results.length} results</span>
        </div>
      </div>
    </div>
  );
}

function getIcon(type: string): string {
  const icons: Record<string, string> = {
    project: '📁',
    memory: '🧠',
    task: '✓',
    document: '📄',
    conversation: '💬',
  };
  return icons[type] || '•';
}
