import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Application, Event, ApplicationStatus } from '@/types';
import { mockApplications, mockEvents } from '@/data/mockData';

interface ApplicationStore {
  applications: Application[];
  events: Event[];
  selectedApplicationId: string | null;
  isDrawerOpen: boolean;
  searchQuery: string;
  
  // Actions
  setApplications: (applications: Application[]) => void;
  addApplication: (application: Application) => void;
  updateApplication: (id: string, updates: Partial<Application>) => void;
  deleteApplication: (id: string) => void;
  moveApplication: (id: string, newStatus: ApplicationStatus, newIndex?: number) => void;
  reorderApplications: (status: ApplicationStatus, startIndex: number, endIndex: number) => void;
  
  setEvents: (events: Event[]) => void;
  addEvent: (event: Event) => void;
  updateEvent: (id: string, updates: Partial<Event>) => void;
  deleteEvent: (id: string) => void;
  
  setSelectedApplicationId: (id: string | null) => void;
  setIsDrawerOpen: (isOpen: boolean) => void;
  setSearchQuery: (query: string) => void;
  
  // Selectors
  getApplicationsByStatus: (status: ApplicationStatus) => Application[];
  getApplicationById: (id: string) => Application | undefined;
  getEventsByApplicationId: (applicationId: string) => Event[];
  getEventsForMonth: (year: number, month: number) => Event[];
}

export const useApplicationStore = create<ApplicationStore>()(
  persist(
    (set, get) => ({
      applications: mockApplications,
      events: mockEvents,
      selectedApplicationId: null,
      isDrawerOpen: false,
      searchQuery: '',

      setApplications: (applications) => set({ applications }),
      
      addApplication: (application) => set((state) => ({
        applications: [...state.applications, application],
      })),
      
      updateApplication: (id, updates) => set((state) => ({
        applications: state.applications.map((app) =>
          app.id === id ? { ...app, ...updates, updatedAt: new Date().toISOString() } : app
        ),
      })),
      
      deleteApplication: (id) => set((state) => ({
        applications: state.applications.filter((app) => app.id !== id),
        events: state.events.filter((event) => event.applicationId !== id),
      })),
      
      moveApplication: (id, newStatus, newIndex) => set((state) => {
        const applications = [...state.applications];
        const appIndex = applications.findIndex((app) => app.id === id);
        if (appIndex === -1) return state;
        
        applications[appIndex] = {
          ...applications[appIndex],
          status: newStatus,
          updatedAt: new Date().toISOString(),
        };
        
        return { applications };
      }),
      
      reorderApplications: (status, startIndex, endIndex) => set((state) => {
        const statusApps = state.applications.filter((app) => app.status === status);
        const otherApps = state.applications.filter((app) => app.status !== status);
        
        const [removed] = statusApps.splice(startIndex, 1);
        statusApps.splice(endIndex, 0, removed);
        
        return { applications: [...otherApps, ...statusApps] };
      }),

      setEvents: (events) => set({ events }),
      
      addEvent: (event) => set((state) => ({
        events: [...state.events, event],
      })),
      
      updateEvent: (id, updates) => set((state) => ({
        events: state.events.map((event) =>
          event.id === id ? { ...event, ...updates } : event
        ),
      })),
      
      deleteEvent: (id) => set((state) => ({
        events: state.events.filter((event) => event.id !== id),
      })),

      setSelectedApplicationId: (id) => set({ selectedApplicationId: id }),
      setIsDrawerOpen: (isOpen) => set({ isDrawerOpen: isOpen }),
      setSearchQuery: (query) => set({ searchQuery: query }),

      getApplicationsByStatus: (status) => {
        const { applications, searchQuery } = get();
        return applications
          .filter((app) => app.status === status)
          .filter((app) => 
            searchQuery === '' ||
            app.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
            app.role.toLowerCase().includes(searchQuery.toLowerCase())
          );
      },
      
      getApplicationById: (id) => get().applications.find((app) => app.id === id),
      
      getEventsByApplicationId: (applicationId) => 
        get().events.filter((event) => event.applicationId === applicationId),
      
      getEventsForMonth: (year, month) => {
        return get().events.filter((event) => {
          const eventDate = new Date(event.dateTime);
          return eventDate.getFullYear() === year && eventDate.getMonth() === month;
        });
      },
    }),
    {
      name: 'job-tracker-storage',
    }
  )
);
