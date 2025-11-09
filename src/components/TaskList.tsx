import { Task } from '@/hooks/useProjects';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { Calendar, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskListProps {
  tasks: Task[];
}

const statusConfig = {
  'todo': { label: 'To Do', className: 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200' },
  'in-progress': { label: 'In Progress', className: 'bg-teal-500 text-white' },
  'review': { label: 'Review', className: 'bg-amber-500 text-white' },
  'done': { label: 'Done', className: 'bg-emerald-500 text-white' },
};

const priorityConfig = {
  'high': { className: 'text-destructive border-destructive' },
  'medium': { className: 'text-warning border-warning' },
  'low': { className: 'text-muted-foreground border-muted-foreground' },
};

export function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>No tasks yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {tasks.map((task, index) => (
        <div
          key={task.id}
          className="group relative border-2 rounded-xl p-5 hover:bg-gradient-to-br hover:from-slate-50 hover:to-gray-50 dark:hover:from-slate-800 dark:hover:to-slate-900 transition-all duration-300 cursor-pointer hover:shadow-lg hover:-translate-y-0.5 animate-in fade-in slide-in-from-bottom-4 duration-500 overflow-hidden bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm"
          style={{
            animationDelay: `${index * 50}ms`
          }}
        >
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-indigo-100/30 dark:via-indigo-900/30 to-transparent" />
          </div>
          <div className="relative z-10">
          <div className="flex items-start gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <h4 className="font-medium text-sm group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                  {task.title}
                </h4>
                <Badge
                  variant="outline"
                  className={cn('text-xs', priorityConfig[task.priority].className)}
                >
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                </Badge>
              </div>
              
              <p className="text-sm text-muted-foreground line-clamp-1 mb-3">
                {task.description}
              </p>

              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Avatar className="h-5 w-5">
                    <div className="h-full w-full bg-gradient-to-br from-teal-500/20 to-indigo-500/20 flex items-center justify-center text-[10px] font-medium text-teal-700 dark:text-teal-300">
                      {task.assignee.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </div>
                  </Avatar>
                  <span>{task.assignee.split(' ')[0]}</span>
                </div>

                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>{new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                </div>

                {task.tags.length > 0 && (
                  <div className="flex items-center gap-1">
                    <Tag className="h-3 w-3" />
                    <span>{task.tags[0]}</span>
                    {task.tags.length > 1 && (
                      <span className="text-muted-foreground">+{task.tags.length - 1}</span>
                    )}
                  </div>
                )}
              </div>
            </div>

            <Badge className={cn('shrink-0 transition-transform duration-300 group-hover:scale-110', statusConfig[task.status].className)}>
              {statusConfig[task.status].label}
            </Badge>
          </div>
          </div>
        </div>
      ))}
    </div>
  );
}
