import { useNavigate } from 'react-router-dom';
import { Calendar, Users, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Project } from '@/hooks/useProjects';
import { cn } from '@/lib/utils';
import { format, differenceInDays, isPast, isToday } from 'date-fns';

interface ProjectCardProps {
  project: Project;
}

const statusColors = {
  active: 'bg-gradient-to-r from-indigo-500 to-indigo-600 dark:from-indigo-600 dark:to-indigo-700 text-white shadow-lg',
  complete: 'bg-gradient-to-r from-emerald-500 to-teal-600 dark:from-emerald-600 dark:to-teal-700 text-white shadow-lg',
  hold: 'bg-gradient-to-r from-amber-500 to-orange-500 dark:from-amber-600 dark:to-orange-600 text-white shadow-lg',
};

const statusBorderColors = {
  active: 'border-l-4 border-indigo-500 dark:border-indigo-600',
  complete: 'border-l-4 border-emerald-500 dark:border-emerald-600',
  hold: 'border-l-4 border-amber-500 dark:border-amber-600',
};

const statusCardBg = {
  active: 'bg-gradient-to-br from-indigo-50/50 to-indigo-100/30 dark:from-indigo-950/30 dark:to-indigo-900/20',
  complete: 'bg-gradient-to-br from-emerald-50/50 to-teal-100/30 dark:from-emerald-950/30 dark:to-teal-900/20',
  hold: 'bg-gradient-to-br from-amber-50/50 to-orange-100/30 dark:from-amber-950/30 dark:to-orange-900/20',
};

export function ProjectCard({ project }: ProjectCardProps) {
  const navigate = useNavigate();

  const completedTasks = project.tasks.filter(t => t.status === 'done').length;
  const totalTasks = project.tasks.length;

  const dueDate = new Date(project.dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  dueDate.setHours(0, 0, 0, 0);

  const daysRemaining = differenceInDays(dueDate, today);
  const isOverdue = isPast(dueDate) && !isToday(dueDate) && project.status !== 'complete';
  const isDueToday = isToday(dueDate);

  const getDaysText = () => {
    if (project.status === 'complete') {
      return 'Complete';
    }
    if (isDueToday) {
      return 'Due today';
    }
    if (isOverdue) {
      return `${Math.abs(daysRemaining)} days overdue`;
    }
    if (daysRemaining === 0) {
      return 'Due today';
    }
    if (daysRemaining === 1) {
      return 'Due tomorrow';
    }
    return `${daysRemaining} days left`;
  };

  const getDateColor = () => {
    if (project.status === 'complete') {
      return 'text-emerald-600 dark:text-emerald-400';
    }
    if (isOverdue) {
      return 'text-red-600 dark:text-red-400';
    }
    if (isDueToday || daysRemaining <= 3) {
      return 'text-amber-600 dark:text-amber-400';
    }
    return 'text-muted-foreground';
  };

  const handleClick = () => {
    navigate(`/project/${project.id}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <Card
      className={cn(
        'group relative cursor-pointer h-full w-full flex flex-col overflow-hidden',
        'transition-all duration-300 ease-out',
        'hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-1',
        'animate-in fade-in slide-in-from-bottom-4 duration-500',
        'border-2 shadow-lg backdrop-blur-sm',
        statusBorderColors[project.status],
        statusCardBg[project.status]
      )}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${project.name}`}
    >
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none z-0">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-white/30 dark:via-white/15 to-transparent" />
      </div>

      <div className="relative z-10">
        <CardHeader className="pb-3 flex-shrink-0">
          <div className="flex items-start justify-between gap-3">
            <CardTitle className="text-lg font-bold group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300 line-clamp-1">
              {project.name}
            </CardTitle>
            <Badge className={cn('shrink-0 text-xs font-semibold transition-transform duration-300 group-hover:scale-110', statusColors[project.status])}>
              {project.status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 mt-2 transition-colors duration-300 group-hover:text-foreground/80">
            {project.description}
          </p>
        </CardHeader>

        <CardContent className="space-y-4 flex-grow flex flex-col justify-between p-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground font-semibold uppercase tracking-wide">Progress</span>
              <span className="font-bold text-foreground text-sm">{project.progress}%</span>
            </div>
            <Progress value={project.progress} className="h-3 shadow-inner" />
          </div>

          <div className="space-y-3 pt-3 border-t border-border/50">
            <div className="flex items-center gap-4 text-xs text-muted-foreground min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <span className="truncate font-medium">{completedTasks}/{totalTasks} tasks</span>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <Users className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <span className="font-medium">{project.team.length}</span>
              </div>
            </div>

            <div className={cn('flex items-center gap-2 text-xs font-semibold', getDateColor())}>
              {isOverdue ? (
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
              ) : isDueToday ? (
                <Clock className="h-4 w-4 flex-shrink-0" />
              ) : (
                <Calendar className="h-4 w-4 flex-shrink-0" />
              )}
              <div className="flex flex-col min-w-0">
                <span className="truncate">{getDaysText()}</span>
                <span className="text-[10px] opacity-75 font-normal">
                  {format(dueDate, 'MMM dd, yyyy')}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </div>
    </Card>
  );
}
