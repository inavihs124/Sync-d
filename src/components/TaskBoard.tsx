import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import type { TaskStatus, Task } from '../data/mockData';
import { TaskCard } from './TaskCard';
import { TaskDrawer } from './TaskDrawer';

export const TaskBoard: React.FC = () => {
  const { tasks } = useAppContext();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const columns: { id: TaskStatus; title: string }[] = [
    { id: 'todo', title: 'To Do' },
    { id: 'in-progress', title: 'In Progress' },
    { id: 'done', title: 'Done' }
  ];

  return (
    <div className="flex-1 overflow-x-auto p-6 flex space-x-6">
      {columns.map(col => (
        <div key={col.id} className="flex-1 min-w-[320px] max-w-[400px] flex flex-col bg-[var(--card)]/50 rounded-2xl p-4 border border-[var(--border)]">
          <div className="flex items-center justify-between mb-4 px-2">
            <h2 className="font-bold text-lg">{col.title}</h2>
            <span className="bg-[var(--background)] text-xs font-bold px-2.5 py-1 rounded-full border border-[var(--border)]">
              {tasks.filter(t => t.status === col.id).length}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pr-2 no-scrollbar pb-4">
            {tasks
              .filter(t => t.status === col.id)
              .map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onClick={() => setSelectedTask(task)}
                />
              ))}
          </div>
        </div>
      ))}

      {selectedTask && (
        <TaskDrawer
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
        />
      )}
    </div>
  );
};
