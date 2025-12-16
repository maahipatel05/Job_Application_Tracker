import { Application, Event, ApplicationStatus, Priority } from '@/types';

const companies = [
  { name: 'Stripe', logo: '💳' },
  { name: 'Airbnb', logo: '🏠' },
  { name: 'Spotify', logo: '🎵' },
  { name: 'Netflix', logo: '🎬' },
  { name: 'Figma', logo: '🎨' },
  { name: 'Notion', logo: '📝' },
  { name: 'Linear', logo: '⚡' },
  { name: 'Vercel', logo: '▲' },
  { name: 'GitHub', logo: '🐙' },
  { name: 'Slack', logo: '💬' },
  { name: 'Discord', logo: '🎮' },
  { name: 'Twitch', logo: '📺' },
  { name: 'Dropbox', logo: '📦' },
  { name: 'Coinbase', logo: '🪙' },
  { name: 'Square', logo: '⬜' },
];

const roles = [
  'Senior Frontend Engineer',
  'Full Stack Developer',
  'Product Designer',
  'Engineering Manager',
  'DevOps Engineer',
  'Staff Engineer',
  'UX Designer',
  'Data Engineer',
  'Mobile Developer',
  'Backend Engineer',
];

const locations = [
  'San Francisco, CA',
  'New York, NY',
  'Remote',
  'Seattle, WA',
  'Austin, TX',
  'London, UK',
  'Berlin, Germany',
  'Toronto, Canada',
];

const sources = ['LinkedIn', 'Company Website', 'Referral', 'Indeed', 'AngelList', 'Hired', 'Recruiter'];

const statuses: ApplicationStatus[] = ['wishlist', 'applied', 'interview', 'offer', 'rejected'];
const priorities: Priority[] = ['high', 'medium', 'low'];

function randomDate(start: Date, end: Date): string {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString();
}

function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function generateMockApplications(count: number = 30): Application[] {
  const applications: Application[] = [];
  const now = new Date();
  const threeMonthsAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);

  for (let i = 0; i < count; i++) {
    const company = companies[i % companies.length];
    const createdAt = randomDate(threeMonthsAgo, now);
    
    applications.push({
      id: generateId(),
      company: company.name,
      companyLogo: company.logo,
      role: roles[Math.floor(Math.random() * roles.length)],
      location: locations[Math.floor(Math.random() * locations.length)],
      salaryRange: `$${120 + Math.floor(Math.random() * 80)}k - $${180 + Math.floor(Math.random() * 100)}k`,
      source: sources[Math.floor(Math.random() * sources.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      priority: priorities[Math.floor(Math.random() * priorities.length)],
      createdAt,
      updatedAt: createdAt,
      notes: i % 3 === 0 ? 'Great company culture. Interesting tech stack with modern tooling.' : '',
    });
  }

  return applications;
}

export function generateMockEvents(applications: Application[], count: number = 10): Event[] {
  const events: Event[] = [];
  const now = new Date();
  const nextMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
  const interviewApps = applications.filter(a => a.status === 'interview' || a.status === 'applied');

  const eventTypes: Array<'interview' | 'followup' | 'deadline'> = ['interview', 'followup', 'deadline'];

  for (let i = 0; i < count && i < interviewApps.length; i++) {
    events.push({
      id: generateId(),
      applicationId: interviewApps[i].id,
      title: eventTypes[i % 3] === 'interview' 
        ? `${interviewApps[i].company} Interview` 
        : eventTypes[i % 3] === 'followup' 
        ? `Follow up with ${interviewApps[i].company}` 
        : `${interviewApps[i].company} Application Deadline`,
      type: eventTypes[i % 3],
      dateTime: randomDate(now, nextMonth),
      reminderMinutes: [15, 30, 60, 1440][Math.floor(Math.random() * 4)],
    });
  }

  return events;
}

// Initialize mock data
export const mockApplications = generateMockApplications(30);
export const mockEvents = generateMockEvents(mockApplications, 10);
