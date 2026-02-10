import { ActivityFeed } from '@/components/ActivityFeed';
import { Calendar } from '@/components/Calendar';
import { GlobalSearch } from '@/components/GlobalSearch';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <GlobalSearch />
      
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Mission Control</h1>
          <button 
            onClick={() => document.dispatchEvent(new KeyboardEvent('keydown', { metaKey: true, key: 'k' }))}
            className="px-4 py-2 bg-zinc-900 dark:bg-zinc-700 text-white rounded-lg text-sm hover:bg-zinc-800 transition-colors"
          >
            Search ⌘K
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="p-4 border-b border-zinc-200 dark:border-zinc-800">
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Activity Feed</h2>
            </div>
            <ActivityFeed />
          </section>

          <section className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="p-4 border-b border-zinc-200 dark:border-zinc-800">
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Calendar</h2>
            </div>
            <Calendar />
          </section>
        </div>
      </main>
    </div>
  );
}
