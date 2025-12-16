export type ApplicationStatus = 'wishlist' | 'applied' | 'interview' | 'offer' | 'rejected';

export type Priority = 'high' | 'medium' | 'low';

export type EventType = 'interview' | 'followup' | 'deadline';

export interface Application {
  id: string;
  company: string;
  role: string;
  location: string;
  salaryRange?: string;
  source: string;
  status: ApplicationStatus;
  priority: Priority;
  createdAt: string;
  updatedAt: string;
  notes: string;
  companyLogo?: string;
}

export interface Event {
  id: string;
  applicationId: string;
  title: string;
  type: EventType;
  dateTime: string;
  reminderMinutes?: number;
}

export interface Attachment {
  id: string;
  applicationId: string;
  label: string;
  url: string;
}

export interface StatusColumn {
  id: ApplicationStatus;
  title: string;
  color: string;
  applications: Application[];
}

export const STATUS_CONFIG: Record<ApplicationStatus, { title: string; color: string; bgClass: string }> = {
  wishlist: { title: 'Wishlist', color: 'status-wishlist', bgClass: 'status-wishlist' },
  applied: { title: 'Applied', color: 'status-applied', bgClass: 'status-applied' },
  interview: { title: 'Interview', color: 'status-interview', bgClass: 'status-interview' },
  offer: { title: 'Offer', color: 'status-offer', bgClass: 'status-offer' },
  rejected: { title: 'Rejected', color: 'status-rejected', bgClass: 'status-rejected' },
};

export const PRIORITY_CONFIG: Record<Priority, { label: string; colorClass: string }> = {
  high: { label: 'High', colorClass: 'priority-high' },
  medium: { label: 'Medium', colorClass: 'priority-medium' },
  low: { label: 'Low', colorClass: 'priority-low' },
};

export const EVENT_TYPE_CONFIG: Record<EventType, { label: string; icon: string; color: string }> = {
  interview: { label: 'Interview', icon: 'Video', color: 'status-interview' },
  followup: { label: 'Follow Up', icon: 'Mail', color: 'status-applied' },
  deadline: { label: 'Deadline', icon: 'Clock', color: 'status-rejected' },
};
