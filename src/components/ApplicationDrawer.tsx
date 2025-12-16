import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  X,
  Building2,
  MapPin,
  DollarSign,
  ExternalLink,
  Calendar,
  Clock,
  Plus,
  Edit2,
  Save,
  Trash2,
  FileText,
  Link as LinkIcon,
  Video,
  Mail,
} from 'lucide-react';
import { Application, Event, STATUS_CONFIG, PRIORITY_CONFIG, EVENT_TYPE_CONFIG } from '@/types';
import { StatusBadge, PriorityTag } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useApplicationStore } from '@/store/applicationStore';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface ApplicationDrawerProps {
  application: Application | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ApplicationDrawer({ application, isOpen, onClose }: ApplicationDrawerProps) {
  const { updateApplication, deleteApplication, getEventsByApplicationId, addEvent, deleteEvent } = useApplicationStore();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [editedApp, setEditedApp] = useState<Partial<Application>>({});

  if (!application) return null;

  const events = getEventsByApplicationId(application.id);

  const handleSave = () => {
    updateApplication(application.id, editedApp);
    setIsEditing(false);
    toast({
      title: 'Changes saved',
      description: 'Application has been updated successfully.',
    });
  };

  const handleDelete = () => {
    deleteApplication(application.id);
    onClose();
    toast({
      title: 'Application deleted',
      description: `${application.company} has been removed.`,
    });
  };

  const handleAddEvent = () => {
    const newEvent: Event = {
      id: Math.random().toString(36).substr(2, 9),
      applicationId: application.id,
      title: 'New Event',
      type: 'followup',
      dateTime: new Date().toISOString(),
    };
    addEvent(newEvent);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-xl z-50 bg-card border-l border-border shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-start justify-between p-6 border-b border-border">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-muted text-2xl">
                    {application.companyLogo || application.company[0]}
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">{application.company}</h2>
                    <p className="text-muted-foreground">{application.role}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <StatusBadge status={application.status} size="sm" />
                      <PriorityTag priority={application.priority} showLabel />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {isEditing ? (
                    <Button size="sm" onClick={handleSave}>
                      <Save className="h-4 w-4 mr-1" />
                      Save
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
                      <Edit2 className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                  )}
                  <Button variant="ghost" size="icon" onClick={onClose}>
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto scrollbar-thin">
                <Tabs defaultValue="overview" className="w-full">
                  <div className="px-6 pt-4">
                    <TabsList className="w-full bg-muted/50">
                      <TabsTrigger value="overview" className="flex-1">Overview</TabsTrigger>
                      <TabsTrigger value="notes" className="flex-1">Notes</TabsTrigger>
                      <TabsTrigger value="events" className="flex-1">Events</TabsTrigger>
                      <TabsTrigger value="timeline" className="flex-1">Timeline</TabsTrigger>
                    </TabsList>
                  </div>

                  <TabsContent value="overview" className="p-6 space-y-6">
                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-4">
                      <DetailItem
                        icon={<MapPin className="h-4 w-4" />}
                        label="Location"
                        value={application.location}
                        isEditing={isEditing}
                        onChange={(val) => setEditedApp({ ...editedApp, location: val })}
                      />
                      <DetailItem
                        icon={<DollarSign className="h-4 w-4" />}
                        label="Salary"
                        value={application.salaryRange}
                        isEditing={isEditing}
                        onChange={(val) => setEditedApp({ ...editedApp, salaryRange: val })}
                      />
                      <DetailItem
                        icon={<ExternalLink className="h-4 w-4" />}
                        label="Source"
                        value={application.source}
                        isEditing={isEditing}
                        onChange={(val) => setEditedApp({ ...editedApp, source: val })}
                      />
                      <DetailItem
                        icon={<Calendar className="h-4 w-4" />}
                        label="Applied"
                        value={new Date(application.createdAt).toLocaleDateString()}
                      />
                    </div>

                    {/* Status & Priority */}
                    {isEditing && (
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Status</Label>
                          <Select
                            value={editedApp.status || application.status}
                            onValueChange={(val) => setEditedApp({ ...editedApp, status: val as Application['status'] })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {Object.entries(STATUS_CONFIG).map(([key, config]) => (
                                <SelectItem key={key} value={key}>{config.title}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Priority</Label>
                          <Select
                            value={editedApp.priority || application.priority}
                            onValueChange={(val) => setEditedApp({ ...editedApp, priority: val as Application['priority'] })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {Object.entries(PRIORITY_CONFIG).map(([key, config]) => (
                                <SelectItem key={key} value={key}>{config.label}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="notes" className="p-6">
                    <Textarea
                      placeholder="Add notes about this application..."
                      value={editedApp.notes ?? application.notes}
                      onChange={(e) => setEditedApp({ ...editedApp, notes: e.target.value })}
                      className="min-h-[200px] resize-none"
                      readOnly={!isEditing}
                    />
                    {isEditing && (
                      <Button className="mt-4" onClick={handleSave}>
                        <Save className="h-4 w-4 mr-2" />
                        Save Notes
                      </Button>
                    )}
                  </TabsContent>

                  <TabsContent value="events" className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Upcoming Events</h4>
                      <Button size="sm" variant="outline" onClick={handleAddEvent}>
                        <Plus className="h-4 w-4 mr-1" />
                        Add Event
                      </Button>
                    </div>
                    
                    {events.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <Calendar className="h-10 w-10 mx-auto mb-2 opacity-50" />
                        <p>No events scheduled</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {events.map((event) => (
                          <EventCard key={event.id} event={event} onDelete={() => deleteEvent(event.id)} />
                        ))}
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="timeline" className="p-6">
                    <Timeline application={application} events={events} />
                  </TabsContent>
                </Tabs>
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-border">
                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={handleDelete}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Application
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function DetailItem({
  icon,
  label,
  value,
  isEditing,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
  isEditing?: boolean;
  onChange?: (value: string) => void;
}) {
  return (
    <div className="glass rounded-lg p-3">
      <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
        {icon}
        {label}
      </div>
      {isEditing && onChange ? (
        <Input
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="h-8 text-sm"
        />
      ) : (
        <p className="font-medium text-foreground">{value || 'Not specified'}</p>
      )}
    </div>
  );
}

function EventCard({ event, onDelete }: { event: Event; onDelete: () => void }) {
  const config = EVENT_TYPE_CONFIG[event.type];
  const IconComponent = event.type === 'interview' ? Video : event.type === 'followup' ? Mail : Clock;

  return (
    <div className="glass rounded-lg p-4 flex items-center justify-between group">
      <div className="flex items-center gap-3">
        <div className={cn('p-2 rounded-lg', config.color)}>
          <IconComponent className="h-4 w-4" />
        </div>
        <div>
          <p className="font-medium text-foreground">{event.title}</p>
          <p className="text-sm text-muted-foreground">
            {new Date(event.dateTime).toLocaleString()}
          </p>
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={onDelete}
      >
        <Trash2 className="h-4 w-4 text-destructive" />
      </Button>
    </div>
  );
}

function Timeline({ application, events }: { application: Application; events: Event[] }) {
  const items = [
    {
      date: application.createdAt,
      title: 'Application Created',
      description: `Added ${application.company} to tracking`,
    },
    ...events.map((e) => ({
      date: e.dateTime,
      title: e.title,
      description: EVENT_TYPE_CONFIG[e.type].label,
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="relative">
      <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
      <div className="space-y-6">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative pl-10"
          >
            <div className="absolute left-2 top-1.5 h-4 w-4 rounded-full bg-primary border-4 border-background" />
            <div className="glass rounded-lg p-3">
              <p className="text-sm text-muted-foreground">
                {new Date(item.date).toLocaleDateString()}
              </p>
              <p className="font-medium text-foreground">{item.title}</p>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
