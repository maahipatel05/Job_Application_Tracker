import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Video, Mail, Clock, Calendar as CalendarIcon } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { Button } from '@/components/ui/button';
import { useApplicationStore } from '@/store/applicationStore';
import { Event, EVENT_TYPE_CONFIG } from '@/types';
import { cn } from '@/lib/utils';
import { EmptyState } from '@/components/EmptyState';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function CalendarPage() {
  const { events, applications, getEventsForMonth } = useApplicationStore();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [filterType, setFilterType] = useState<string>('all');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthEvents = useMemo(() => {
    const allEvents = getEventsForMonth(year, month);
    if (filterType === 'all') return allEvents;
    return allEvents.filter(e => e.type === filterType);
  }, [year, month, filterType, getEventsForMonth]);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const days: Array<{ date: number | null; events: Event[] }> = [];

    // Add empty slots for days before the first day of the month
    for (let i = 0; i < startingDay; i++) {
      days.push({ date: null, events: [] });
    }

    // Add days of the month with their events
    for (let day = 1; day <= daysInMonth; day++) {
      const dayEvents = monthEvents.filter((event) => {
        const eventDate = new Date(event.dateTime);
        return eventDate.getDate() === day;
      });
      days.push({ date: day, events: dayEvents });
    }

    return days;
  }, [year, month, monthEvents]);

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(new Date(year, month + (direction === 'next' ? 1 : -1), 1));
  };

  const getEventIcon = (type: Event['type']) => {
    switch (type) {
      case 'interview': return Video;
      case 'followup': return Mail;
      case 'deadline': return Clock;
    }
  };

  const getEventColor = (type: Event['type']) => {
    switch (type) {
      case 'interview': return 'bg-status-interview text-foreground';
      case 'followup': return 'bg-status-applied text-foreground';
      case 'deadline': return 'bg-status-rejected text-foreground';
    }
  };

  const getApplicationForEvent = (event: Event) => {
    return applications.find(app => app.id === event.applicationId);
  };

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-6"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Calendar</h1>
            <p className="text-muted-foreground">Track interviews and deadlines</p>
          </div>

          <div className="flex items-center gap-3">
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Events</SelectItem>
                <SelectItem value="interview">Interviews</SelectItem>
                <SelectItem value="followup">Follow Ups</SelectItem>
                <SelectItem value="deadline">Deadlines</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Calendar Card */}
        <div className="glass rounded-2xl p-6">
          {/* Calendar Navigation */}
          <div className="flex items-center justify-between mb-6">
            <Button variant="ghost" size="icon" onClick={() => navigateMonth('prev')}>
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <h2 className="text-xl font-semibold">
              {MONTHS[month]} {year}
            </h2>
            <Button variant="ghost" size="icon" onClick={() => navigateMonth('next')}>
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {DAYS.map((day) => (
              <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((day, index) => {
              const isToday = day.date === new Date().getDate() && 
                month === new Date().getMonth() && 
                year === new Date().getFullYear();

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.01 }}
                  className={cn(
                    'min-h-[100px] rounded-xl p-2 transition-colors',
                    day.date ? 'bg-muted/30 hover:bg-muted/50' : 'bg-transparent',
                    isToday && 'ring-2 ring-primary bg-primary/10'
                  )}
                >
                  {day.date && (
                    <>
                      <span className={cn(
                        'text-sm font-medium',
                        isToday ? 'text-primary' : 'text-foreground'
                      )}>
                        {day.date}
                      </span>
                      <div className="mt-1 space-y-1">
                        {day.events.slice(0, 2).map((event) => {
                          const Icon = getEventIcon(event.type);
                          const app = getApplicationForEvent(event);
                          return (
                            <div
                              key={event.id}
                              className={cn(
                                'text-xs p-1.5 rounded-md flex items-center gap-1 truncate',
                                getEventColor(event.type)
                              )}
                              title={event.title}
                            >
                              <Icon className="h-3 w-3 flex-shrink-0" />
                              <span className="truncate">{app?.company || event.title}</span>
                            </div>
                          );
                        })}
                        {day.events.length > 2 && (
                          <span className="text-xs text-muted-foreground">
                            +{day.events.length - 2} more
                          </span>
                        )}
                      </div>
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="glass rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-4">Upcoming Events</h3>
          {events.length === 0 ? (
            <EmptyState
              icon={<CalendarIcon className="h-10 w-10" />}
              title="No Events Scheduled"
              description="Add interviews, follow-ups, and deadlines to stay organized"
              className="py-8"
            />
          ) : (
            <div className="space-y-3">
              {events
                .filter(e => new Date(e.dateTime) >= new Date())
                .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime())
                .slice(0, 5)
                .map((event) => {
                  const Icon = getEventIcon(event.type);
                  const app = getApplicationForEvent(event);
                  return (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-4 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <div className={cn('p-2 rounded-lg', getEventColor(event.type))}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground truncate">{event.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {app?.company} • {new Date(event.dateTime).toLocaleString()}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
            </div>
          )}
        </div>
      </motion.div>
    </AppShell>
  );
}
