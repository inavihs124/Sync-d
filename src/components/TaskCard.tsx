import React from 'react'; https://github.com/inavihs124/Sync-d.git
import { Clock, MessageSquare, GripVertical } from 'lucide-react';
import { Task } from '../data/mockData';
import { useAppContext } from '../context/AppContext';

interface TaskCardProps {
  task: Task;
  onClick: () => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onClick }) => {
  const { users, comments } = useAppContext();
  const assignee = users.find(u => u.id === task.assigneeId);
  const taskComments = comments.filter(c => c.taskId === task.id);

  // Check if task is in progress for more than 24 hours
  const isOverdue = task.status === 'in-progress' &&
    (new Date().getTime() - new Date(task.updatedAt).getTime()) > 86400000;

  const priorityColor = {
    urgent: 'bg-red-500/10 text-red-500 border-red-500/20',
    medium: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    low: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
  }[task.priority];

  return (
    <div
      onClick={onClick}
      className={`group bg-[var(--background)] p-4 rounded-xl border border-[var(--border)] shadow-sm hover:shadow-md hover:border-purple-500/50 transition-all cursor-pointer relative overflow-hidden ${isOverdue ? 'animate-pulse-shake ring-2 ring-red-500/50' : ''}`}
    >
      {/* Drag handle area (visual only for now) */}
      <div className="absolute top-0 left-0 bottom-0 w-6 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-[var(--card)] to-transparent flex items-center justify-center transition-opacity cursor-grab">
        <GripVertical size={14} className="text-slate-400" />
      </div>

      <div className="flex justify-between items-start mb-3">
        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${priorityColor}`}>
          {task.priority}
        </span>
        <span className="text-xs font-bold text-purple-500 bg-purple-500/10 px-2 py-0.5 rounded-full">
          +{task.xpValue} XP
        </span>
      </div>

      <h3 className="font-semibold text-sm mb-4 leading-snug line-clamp-2">
        {task.title}
      </h3>

      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center space-x-3">
          {assignee && (
            <div className="flex items-center space-x-2" title={assignee.name}>
              <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-[10px] font-bold text-white border-2 border-[var(--background)] shadow-sm">
                {assignee.avatar}
              </div>
            </div>
          )}

          {taskComments.length > 0 && (
            <div className="flex items-center text-xs text-slate-400 font-medium">
              <MessageSquare size={12} className="mr-1" />
              {taskComments.length}
            </div>
          )}
        </div>

        {isOverdue && (
          <div className="flex items-center text-xs text-red-500 font-bold bg-red-500/10 px-2 py-1 rounded-md">
            <Clock size={12} className="mr-1" /> Overdue
          </div>
        )}
      </div>
    </div>
  );
};
