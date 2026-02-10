'use client';

import { useState } from 'react';

interface ScheduledTask {
  _id: string;
  title: string;
  description?: string;
  scheduledAt: number;
  durationMinutes?: number;
  status: string;
  recurrenceRule?: string;
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

// Mock recurring tasks
const recurringTasks: ScheduledTask[] = [
  { _id: 'r1', title: 'Memory Checkpoint', description: 'Run memory checkpoint script', scheduledAt: 0, status: 'active', recurrenceRule: 'every 30min', durationMinutes: 5 },
  { _id: 'r2', title: 'Rolling Digest', description: 'Update rolling digest', scheduledAt: 0, status: 'active', recurrenceRule: 'every 2min', durationMinutes: 10 },
  { _id: 'r3', title: 'Health Check', description: 'System health monitoring', scheduledAt: 0, status: 'active', recurrenceRule: 'every 1min', durationMinutes: 2 },
];

// Mock scheduled tasks
const scheduledTasks: ScheduledTask[] = [
  { _id: 's1', title: 'Review PR #28', description: 'Review Handoff Fix PR', scheduledAt: Date.now() + 3600000, status: 'pending', durationMinutes: 30 },
  { _id: 's2', title: 'Deploy Glass Bowl', description: 'Deploy visualization to production', scheduledAt: Date.now() + 7200000, status: 'pending', durationMinutes: 15 },
];

export function Calendar() {
  const [selectedTask, setSelectedTask] = useState<ScheduledTask | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 dark:bg-green-900 border-green-300';
      case 'pending': return 'bg-yellow-100 dark:bg-yellow-900 border-yellow-300';
      case 'completed': return 'bg-gray-100 dark:bg-gray-800 border-gray-300';
      default: return 'bg-zinc-100 dark:bg-zinc-800 border-zinc-300';
    }
  };

  const nextUp = scheduledTasks[0];

  return (
    <div className="w-full p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Calendar</h3>
        {nextUp && (
          <div className="text-sm text-zinc-600 dark:text-zinc-400">
            Next: <span className="font-medium">{nextUp.title}</span>
          </div>
        )}
      </div>

      {/* Always Running */}
      <div className="mb-4 p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800">
        <h4 className="text-xs font-semibold text-zinc-500 mb-2">Always Running</h4>
        <div className="flex flex-wrap gap-2">
          {recurringTasks.map((task) => (
            <div
              key={task._id}
              onClick={() => setSelectedTask(task)}
              className="px-3 py-2 rounded bg-white dark:bg-zinc-700 shadow-sm cursor-pointer text-sm"
            >
              <span className="font-medium">{task.title}</span>
              <span className="text-xs text-zinc-500 ml-2">{task.recurrenceRule}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Grid - Simplified */}
      <div className="overflow-x-auto">
        <div className="grid grid-cols-8 gap-1 min-w-[600px]">
          <div className="p-2 text-center text-xs font-semibold text-zinc-500">Time</div>
          {DAYS.map((day) => (
            <div key={day} className="p-2 text-center text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {day}
            </div>
          ))}
          
          {HOURS.map((hour) => (
            <>
              <div key={`t-${hour}`} className="p-2 text-right text-xs text-zinc-500">
                {hour}:00
              </div>
              {DAYS.map((_, i) => (
                <div
                  key={`${hour}-${i}`}
                  className="min-h-[40px] p-1 rounded border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900"
                >
                  {hour === 10 && i === 2 && (
                    <div className="text-xs bg-blue-100 dark:bg-blue-900 p-1 rounded">
                      Review PR
                    </div>
                  )}
                </div>
              ))}
            </>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedTask(null)}>
          <div className="bg-white dark:bg-zinc-800 rounded-lg p-6 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
            <h4 className="text-lg font-bold mb-2">{selectedTask.title}</h4>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">{selectedTask.description}</p>
            <div className="space-y-1 text-sm">
              <div><strong>Status:</strong> {selectedTask.status}</div>
              {selectedTask.durationMinutes && <div><strong>Duration:</strong> {selectedTask.durationMinutes} min</div>}
              {selectedTask.recurrenceRule && <div><strong>Repeats:</strong> {selectedTask.recurrenceRule}</div>}
            </div>
            <button
              onClick={() => setSelectedTask(null)}
              className="mt-4 w-full px-4 py-2 bg-zinc-900 dark:bg-zinc-700 text-white rounded-lg text-sm"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
