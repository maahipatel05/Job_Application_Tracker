import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import { MapPin, Calendar, GripVertical, MoreHorizontal, Trash2, ExternalLink } from 'lucide-react';
import { Application, STATUS_CONFIG } from '@/types';
import { PriorityTag } from '@/components/StatusBadge';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { useApplicationStore } from '@/store/applicationStore';

interface ApplicationCardProps {
  application: Application;
  onClick: () => void;
  nextEventDate?: string;
}

export function ApplicationCard({ application, onClick, nextEventDate }: ApplicationCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: application.id });

  const { deleteApplication, moveApplication } = useApplicationStore();

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const statusColors: Record<string, string> = {
    wishlist: 'border-l-status-wishlist',
    applied: 'border-l-status-applied',
    interview: 'border-l-status-interview',
    offer: 'border-l-status-offer',
    rejected: 'border-l-status-rejected',
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteApplication(application.id);
  };

  const handleMoveTo = (status: Application['status']) => {
    moveApplication(application.id, status);
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={cn(
        'group glass rounded-xl p-4 cursor-pointer border-l-4 kanban-card',
        statusColors[application.status],
        isDragging && 'dragging shadow-glow opacity-90'
      )}
      onClick={onClick}
    >
      <div className="flex items-start gap-3">
        {/* Drag Handle */}
        <button
          {...attributes}
          {...listeners}
          className="mt-1 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity touch-none"
          onClick={(e) => e.stopPropagation()}
        >
          <GripVertical className="h-4 w-4 text-muted-foreground" />
        </button>

        {/* Company Logo */}
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-muted text-lg">
          {application.companyLogo || application.company[0]}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h4 className="font-semibold text-foreground truncate">
                {application.company}
              </h4>
              <p className="text-sm text-muted-foreground truncate">
                {application.role}
              </p>
            </div>
            
            {/* Actions Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => e.stopPropagation()}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onClick(); }}>
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View Details
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                  Move to...
                </DropdownMenuItem>
                {Object.entries(STATUS_CONFIG)
                  .filter(([key]) => key !== application.status)
                  .map(([key, config]) => (
                    <DropdownMenuItem
                      key={key}
                      onClick={(e) => { e.stopPropagation(); handleMoveTo(key as Application['status']); }}
                      className="pl-6 text-sm"
                    >
                      {config.title}
                    </DropdownMenuItem>
                  ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleDelete}
                  className="text-destructive focus:text-destructive"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Meta info */}
          <div className="mt-3 flex items-center gap-3 flex-wrap">
            {application.location && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" />
                <span className="truncate max-w-[100px]">{application.location}</span>
              </div>
            )}
            {nextEventDate && (
              <div className="flex items-center gap-1 text-xs text-primary">
                <Calendar className="h-3 w-3" />
                <span>{new Date(nextEventDate).toLocaleDateString()}</span>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="mt-3 flex items-center justify-between">
            <PriorityTag priority={application.priority} showLabel />
            {application.salaryRange && (
              <span className="text-xs font-medium text-muted-foreground">
                {application.salaryRange}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
