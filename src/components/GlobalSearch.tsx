'use client';

import { useState, useEffect, useCallback } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { SearchableItem } from '../../convex/schema';

export function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  
  const results = useQuery(
    api.searchableItems.searchItems,
    query.length > 2 ? { query, limit: 20 } : 'skip'
  );

  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) setRecentSearches(JSON.parse(saved));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey && e.key === 'k') {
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

  const handleSelect = useCallback((item: SearchableItem) => {
    const newRecent = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
    setRecentSearches(newRecent);
    localStorage.setItem('recentSearches', JSON.stringify(newRecent));
    
    // Navigate based on entity type
    switch (item.entityType) {
      case 'memory':
        window.location.href = `/memory/${item._id}`;
        break;
      case 'task':
        window.location.href = `/tasks/${item._id}`;
        break;
      case 'document':
        window.location.href = `/docs/${item._id}`;
        break;
      case 'conversation':
        window.location.href = `/chat/${item._id}`;
        break;
    }
    setIsOpen(false);
  }, [query, recentSearches]);

  const groupedResults = results?.items.reduce((acc, item) => {
    if (!acc[item.entityType]) acc[item.entityType] = [];
    acc[item.entityType].push(item);
    return acc;
  }, {} as Record<string, SearchableItem[]>) ?? {};

  const allResults = Object.values(groupedResults).flat();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(i => Math.min(i + 1, allResults.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (allResults[selectedIndex]) {
        handleSelect(allResults[selectedIndex]);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-start justify-center pt-[20vh] p-4 z-50">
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
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search memories, tasks, documents..."
              className="flex-1 bg-transparent outline-none text-zinc-900 dark:text-zinc-100"
            />
            <span className="text-xs text-zinc-400">⌘K</span>
          </div>
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          {query.length === 0 && recentSearches.length > 0 && (
            <div className="p-4">
              <h3 className="text-xs font-semibold text-zinc-500 mb-2">Recent Searches</h3>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((search) => (
                  <button
                    key={search}
                    onClick={() => setQuery(search)}
                    className="px-3 py-1 text-sm rounded-full bg-zinc-100 dark:bg-zinc-700 hover:bg-zinc-200"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          )}

          {results?.items.length === 0 && query.length > 2 && (
            <p className="p-4 text-zinc-500 text-center">No results found</p>
          )}

          {Object.entries(groupedResults).map(([type, items]) => (
            <div key={type}>
              <h3 className="px-4 py-2 text-xs font-semibold text-zinc-500 bg-zinc-50 dark:bg-zinc-900 uppercase tracking-wider">
                {type}
              </h3>
              {items.map((item: SearchableItem, index: number) => (
                <div
                  key={item._id}
                  onClick={() => handleSelect(item)}
                  className={`
                    px-4 py-3 cursor-pointer border-l-4
                    ${selectedIndex === allResults.indexOf(item)
                      ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
                      : 'border-transparent hover:bg-zinc-100 dark:hover:bg-zinc-700'
                    }
                  `}
                >
                  <div className="flex items-start gap-3">
                    <EntityIcon type={item.entityType} />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-zinc-900 dark:text-zinc-100 truncate">{item.title}</h4>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">{item.content}</p>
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

        <div className="p-2 border-t border-zinc-200 dark:border-zinc-700 text-xs text-zinc-500 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span>↑↓ to navigate</span>
            <span>↵ to select</span>
            <span>esc to close</span>
          </div>
          <span>{allResults.length} results</span>
        </div>
      </div>
    </div>
  );
}

function EntityIcon({ type }: { type: string }) {
  const icons: Record<string, string> = {
    memory: '🧠',
    task: '✓',
    document: '📄',
    conversation: '💬',
  };
  return <span className="text-lg">{icons[type] || '•'}</span>;
}
