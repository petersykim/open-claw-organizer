'use client';

import { useEffect, useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { Activity } from '../../convex/schema';

export function ActivityFeed() {
  const activities = useQuery(api.activities.getRecentActivities, { limit: 50 });
  const [filter, setFilter] = useState<string>('all');

  const filteredActivities = activities?.activities.filter(
    (a: Activity) => filter === 'all' || a.actionType === filter
  ) ?? [];

  useEffect(() => {
    const interval = setInterval(() => {
      // Auto-refresh every 30 seconds
      window.location.reload();
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const actionTypes = [...new Set(activities?.activities.map((a: Activity) => a.actionType) ?? [])];

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Activity Feed</h2>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
        >
          <option value="all">All Types</option>
          {actionTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="space-y-3">
        {filteredActivities.length === 0 ? (
          <p className="text-zinc-500 text-center py-8">No activities found</p>
        ) : (
          filteredActivities.map((activity: Activity) => (
            <div
              key={activity._id}
              className="p-4 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  {activity.actionType}
                </span>
                <span className="text-xs text-zinc-400">
                  {new Date(activity.timestamp).toLocaleString()}
                </span>
              </div>
              <p className="text-zinc-900 dark:text-zinc-100">{activity.description}</p>
              {activity.metadata && (
                <pre className="mt-2 text-xs text-zinc-500 bg-zinc-100 dark:bg-zinc-900 p-2 rounded">
                  {JSON.stringify(activity.metadata, null, 2)}
                </pre>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
