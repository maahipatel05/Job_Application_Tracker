import { useState, useCallback } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  closestCorners,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Briefcase, Sparkles } from 'lucide-react';
import { Application, ApplicationStatus, STATUS_CONFIG } from '@/types';
import { KanbanColumn } from '@/components/KanbanColumn';
import { ApplicationCard } from '@/components/ApplicationCard';
import { EmptyState } from '@/components/EmptyState';
import { Button } from '@/components/ui/button';
import { useApplicationStore } from '@/store/applicationStore';
import { cn } from '@/lib/utils';

interface KanbanBoardProps {
  onCardClick: (application: Application) => void;
  onQuickAdd: (status?: ApplicationStatus) => void;
}

export function KanbanBoard({ onCardClick, onQuickAdd }: KanbanBoardProps) {
  const {
    applications,
    getApplicationsByStatus,
    moveApplication,
    searchQuery,
  } = useApplicationStore();

  const [activeId, setActiveId] = useState<string | null>(null);
  const activeApplication = applications.find((app) => app.id === activeId);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  }, []);

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      setActiveId(null);

      if (!over) return;

      const activeApp = applications.find((app) => app.id === active.id);
      if (!activeApp) return;

      // Check if dropped on a column
      const statusKeys = Object.keys(STATUS_CONFIG) as ApplicationStatus[];
      if (statusKeys.includes(over.id as ApplicationStatus)) {
        moveApplication(active.id as string, over.id as ApplicationStatus);
        return;
      }

      // Check if dropped on another card
      const overApp = applications.find((app) => app.id === over.id);
      if (overApp && activeApp.status !== overApp.status) {
        moveApplication(active.id as string, overApp.status);
      }
    },
    [applications, moveApplication]
  );

  const handleDragOver = useCallback(
    (event: DragOverEvent) => {
      const { active, over } = event;
      if (!over) return;

      const activeApp = applications.find((app) => app.id === active.id);
      if (!activeApp) return;

      const statusKeys = Object.keys(STATUS_CONFIG) as ApplicationStatus[];
      const overStatus = statusKeys.includes(over.id as ApplicationStatus)
        ? (over.id as ApplicationStatus)
        : applications.find((app) => app.id === over.id)?.status;

      if (overStatus && activeApp.status !== overStatus) {
        moveApplication(active.id as string, overStatus);
      }
    },
    [applications, moveApplication]
  );

  const filteredApplications = searchQuery
    ? applications.filter(
        (app) =>
          app.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
          app.role.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : applications;

  const hasNoApplications = applications.length === 0;
  const hasNoResults = searchQuery && filteredApplications.length === 0;

  if (hasNoApplications) {
    return (
      <EmptyState
        icon={<Briefcase className="h-12 w-12" />}
        title="Start Your Job Hunt"
        description="Track your job applications, interviews, and offers all in one place. Add your first application to get started!"
        action={
          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={() => onQuickAdd()} className="gap-2">
              <Plus className="h-4 w-4" />
              Add First Application
            </Button>
            <Button variant="outline" className="gap-2">
              <Sparkles className="h-4 w-4" />
              Import Sample Data
            </Button>
          </div>
        }
        className="min-h-[60vh]"
      />
    );
  }

  if (hasNoResults) {
    return (
      <EmptyState
        icon={<Briefcase className="h-12 w-12" />}
        title="No Results Found"
        description={`No applications match "${searchQuery}". Try adjusting your search.`}
        className="min-h-[60vh]"
      />
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragOver={handleDragOver}
    >
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin snap-x snap-mandatory md:snap-none">
        {(Object.keys(STATUS_CONFIG) as ApplicationStatus[]).map((status) => {
          const statusApps = getApplicationsByStatus(status);
          
          return (
            <div key={status} className="snap-start">
              <KanbanColumn
                status={status}
                applications={statusApps}
                onCardClick={onCardClick}
                onQuickAdd={onQuickAdd}
              />
            </div>
          );
        })}
      </div>

      {/* Drag Overlay */}
      <DragOverlay>
        {activeApplication && (
          <div className="rotate-3 scale-105">
            <ApplicationCard
              application={activeApplication}
              onClick={() => {}}
            />
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}
