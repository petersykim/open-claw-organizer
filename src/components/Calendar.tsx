'use client';

import { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { ScheduledTask } from '../../convex/schema';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS = Array.from({ length: 24 }, (_, i) => i);

export function Calendar() {
  const tasks = useQuery(api.scheduledTasks.getUpcomingTasks, { limit: 100 });
  const [selectedTask, setSelectedTask] = useState<ScheduledTask | null>(null);

  const recurringTasks = tasks?.tasks.filter((t: ScheduledTask) => t.recurrenceRule) ?? [];
  const upcomingTasks = tasks?.tasks.filter((t: ScheduledTask) => !t.recurrenceRule && t.scheduledAt > Date.now()) ?? [];

  const getTaskForSlot = (dayIndex: number, hour: number) => {
    return tasks?.tasks.find((task: ScheduledTask) => {
      const taskDate = new Date(task.scheduledAt);
      const taskDay = (taskDate.getDay() + 6) % 7; // Convert to Mon-Sun
      const taskHour = taskDate.getHours();
      return taskDay === dayIndex && taskHour === hour;
    });
  };

  const now = new Date();
  const nextUp = upcomingTasks[0];

  return (
    <div className="w-full max-w-6xl mx-auto p-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Calendar</h2>
        {nextUp && (
          <div className="text-sm text-zinc-600 dark:text-zinc-400">
            Next up: <span className="font-medium">{nextUp.title}</span> in{' '}
            {Math.floor((nextUp.scheduledAt - Date.now()) / 60000)} min
          </div>
        )}
      </div>

      {/* Always Running Section */}
      {recurringTasks.length > 0 && (
        <div className="mb-6 p-4 rounded-lg bg-zinc-100 dark:bg-zinc-800">
          <h3 className="text-sm font-semibold text-zinc-600 dark:text-zinc-400 mb-3">Always Running</h3>
          <div className="flex flex-wrap gap-2">
            {recurringTasks.map((task: ScheduledTask) => (
              <div
                key={task._id}
                onClick={() => setSelectedTask(task)}
                className="px-3 py-2 rounded bg-white dark:bg-zinc-700 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
              >
                <span className="text-sm font-medium">{task.title}</span>
                <span className="text-xs text-zinc-500 ml-2">{task.recurrenceRule}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Weekly Grid */}
      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          <div className="grid grid-cols-8 gap-1">
            {/* Header */}
            <div className="p-2 text-center font-semibold text-zinc-500">Time</div>
            {DAYS.map((day) => (
              <div key={day} className="p-2 text-center font-semibold text-zinc-700 dark:text-zinc-300">
                {day}
              </div>
            ))}

            {/* Time slots */}
            {HOURS.map((hour) => (
              <>
                <div key={`time-${hour}`} className="p-2 text-right text-sm text-zinc-500">
                  {hour}:00
                </div>
                {DAYS.map((_, dayIndex) => {
                  const task = getTaskForSlot(dayIndex, hour);
                  return (
                    <div
                      key={`slot-${dayIndex}-${hour}`}
                      onClick={() => task && setSelectedTask(task)}
                      className={`
                        min-h-[60px] p-1 rounded border
                        ${task 
                          ? 'bg-blue-100 dark:bg-blue-900 border-blue-300 dark:border-blue-700 cursor-pointer' 
                          : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700'
                        }
                      `}
                    >
                      {task && (
                        <div className="text-xs">
                          <div className="font-medium truncate">{task.title}</div>
                          <div className="text-zinc-500">{task.durationMinutes}min</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </>
            ))}
          </div>
        </div>
      </div>

      {/* Task Detail Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-zinc-800 rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-bold mb-2">{selectedTask.title}</h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">{selectedTask.description}</p>
            <div className="space-y-2 text-sm">
              <div><strong>Status:</strong> {selectedTask.status}</div>
              <div><strong>Scheduled:</strong> {new Date(selectedTask.scheduledAt).toLocaleString()}</div>
              {selectedTask.durationMinutes && (
                <div><strong>Duration:</strong> {selectedTask.durationMinutes} minutes</div>
              )}
              {selectedTask.recurrenceRule && (
                <div><strong>Repeats:</strong> {selectedTask.recurrenceRule}</div>
              )}
            </div>
            <button
              onClick={() => setSelectedTask(null)}
              className="mt-4 w-full px-4 py-2 bg-zinc-900 dark:bg-zinc-700 text-white rounded-lg hover:bg-zinc-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
