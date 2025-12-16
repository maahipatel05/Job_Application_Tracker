import { useState } from 'react';
import { motion } from 'framer-motion';
import { Application, ApplicationStatus } from '@/types';
import { AppShell } from '@/components/AppShell';
import { KanbanBoard } from '@/components/KanbanBoard';
import { AddApplicationModal } from '@/components/AddApplicationModal';
import { ApplicationDrawer } from '@/components/ApplicationDrawer';
import { useApplicationStore } from '@/store/applicationStore';

export default function BoardPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [defaultStatus, setDefaultStatus] = useState<ApplicationStatus>('wishlist');
  const { selectedApplicationId, setSelectedApplicationId, isDrawerOpen, setIsDrawerOpen, getApplicationById } = useApplicationStore();

  const selectedApplication = selectedApplicationId ? getApplicationById(selectedApplicationId) : null;

  const handleCardClick = (application: Application) => {
    setSelectedApplicationId(application.id);
    setIsDrawerOpen(true);
  };

  const handleQuickAdd = (status?: ApplicationStatus) => {
    setDefaultStatus(status || 'wishlist');
    setIsModalOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setSelectedApplicationId(null);
  };

  return (
    <AppShell onAddClick={() => setIsModalOpen(true)}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Job Applications</h1>
          <p className="text-muted-foreground">Track and manage your job search journey</p>
        </div>

        {/* Kanban Board */}
        <KanbanBoard onCardClick={handleCardClick} onQuickAdd={handleQuickAdd} />
      </motion.div>

      {/* Add Application Modal */}
      <AddApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultStatus={defaultStatus}
      />

      {/* Application Details Drawer */}
      <ApplicationDrawer
        application={selectedApplication}
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
      />
    </AppShell>
  );
}
