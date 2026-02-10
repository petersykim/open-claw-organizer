'use client';

import { useEffect, useState } from 'react';

interface Activity {
  _id: string;
  actionType: string;
  description: string;
  timestamp: number;
  metadata?: Record<string, unknown>;
}

// Mock data for demo
const mockActivities: Activity[] = [
  { _id: '1', actionType: 'task_complete', description: 'Completed Mission Control dashboard layout', timestamp: Date.now() - 300000, metadata: { project: 'Mission Control' } },
  { _id: '2', actionType: 'commit', description: 'Pushed Glass Bowl MVP to GitHub', timestamp: Date.now() - 600000, metadata: { repo: 'antfarm' } },
  { _id: '3', actionType: 'workflow_start', description: 'Started Handoff Fix investigation', timestamp: Date.now() - 900000 },
  { _id: '4', actionType: 'debug', description: 'Identified agent session spawn bug', timestamp: Date.now() - 1200000 },
  { _id: '5', actionType: 'manual_complete', description: 'Manually completed stalled verify step', timestamp: Date.now() - 1500000 },
];

export function ActivityFeed() {
  const [activities, setActivities] = useState<Activity[]>(mockActivities);
  const [filter, setFilter] = useState<string>('all');

  const filteredActivities = activities.filter(
    (a) => filter === 'all' || a.actionType === filter
  );

  useEffect(() => {
    const interval = setInterval(() => {
      // Would fetch from Convex here
      console.log('Refreshing activities...');
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const actionTypes = [...new Set(activities.map((a) => a.actionType))];

  return (
    <div className="w-full p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Recent Activity</h3>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-sm"
        >
          <option value="all">All</option>
          {actionTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="space-y-3 max-h-[400px] overflow-y-auto">
        {filteredActivities.length === 0 ? (
          <p className="text-zinc-500 text-center py-8">No activities</p>
        ) : (
          filteredActivities.map((activity) => (
            <div
              key={activity._id}
              className="p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium px-2 py-1 rounded bg-zinc-200 dark:bg-zinc-700">
                  {activity.actionType}
                </span>
                <span className="text-xs text-zinc-400">
                  {new Date(activity.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <p className="text-sm text-zinc-900 dark:text-zinc-100">{activity.description}</p>
              {activity.metadata && (
                <pre className="mt-2 text-xs text-zinc-500 bg-zinc-100 dark:bg-zinc-900 p-2 rounded overflow-hidden">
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
