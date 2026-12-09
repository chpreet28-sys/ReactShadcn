import React from 'react'
import type { TodoTask } from './Schema'

type display = {
    displayedTasks: TodoTask[]
}

export const NavList = ({ displayedTasks }: display) => {
  return (
    <div className="mx-auto mt-6 max-w-2xl space-y-3 px-4">
      {displayedTasks.map((t) => {
        return (
          <div
            key={t.id}
            className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-5 py-4 shadow-sm transition hover:shadow-md"
          >
            <span className="text-sm font-medium text-gray-800">
              {t.title}
            </span>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
              Task #{t.id}
            </span>
          </div>
        );
      })}
    </div>
  );
};
