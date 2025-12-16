import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Application, ApplicationStatus, STATUS_CONFIG } from '@/types';
import { ApplicationCard } from '@/components/ApplicationCard';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface KanbanColumnProps {
  status: ApplicationStatus;
  applications: Application[];
  onCardClick: (application: Application) => void;
  onQuickAdd: (status: ApplicationStatus) => void;
}

export function KanbanColumn({ status, applications, onCardClick, onQuickAdd }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: status });
  const config = STATUS_CONFIG[status];

  const statusHeaderColors: Record<ApplicationStatus, string> = {
    wishlist: 'bg-status-wishlist-bg border-status-wishlist/30',
    applied: 'bg-status-applied-bg border-status-applied/30',
    interview: 'bg-status-interview-bg border-status-interview/30',
    offer: 'bg-status-offer-bg border-status-offer/30',
    rejected: 'bg-status-rejected-bg border-status-rejected/30',
  };

  const statusDotColors: Record<ApplicationStatus, string> = {
    wishlist: 'bg-status-wishlist',
    applied: 'bg-status-applied',
    interview: 'bg-status-interview',
    offer: 'bg-status-offer',
    rejected: 'bg-status-rejected',
  };

  return (
    <div className="flex flex-col w-80 flex-shrink-0">
      {/* Column Header */}
      <div
        className={cn(
          'flex items-center justify-between p-3 rounded-t-xl border',
          statusHeaderColors[status]
        )}
      >
        <div className="flex items-center gap-2">
          <span className={cn('h-2.5 w-2.5 rounded-full', statusDotColors[status])} />
          <h3 className="font-semibold text-foreground">{config.title}</h3>
          <span className="text-sm text-muted-foreground">({applications.length})</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={() => onQuickAdd(status)}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {/* Cards Container */}
      <div
        ref={setNodeRef}
        className={cn(
          'flex-1 min-h-[200px] p-3 space-y-3 rounded-b-xl border border-t-0 border-border bg-muted/30 transition-colors duration-200 overflow-y-auto scrollbar-thin',
          isOver && 'bg-primary/5 border-primary/30'
        )}
      >
        <SortableContext
          items={applications.map((app) => app.id)}
          strategy={verticalListSortingStrategy}
        >
          {applications.map((application, index) => (
            <motion.div
              key={application.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <ApplicationCard
                application={application}
                onClick={() => onCardClick(application)}
              />
            </motion.div>
          ))}
        </SortableContext>

        {applications.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-8 text-center"
          >
            <div className="text-muted-foreground text-sm">
              No applications yet
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="mt-2 text-primary"
              onClick={() => onQuickAdd(status)}
            >
              <Plus className="h-4 w-4 mr-1" />
              Add one
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
