import { motion } from 'framer-motion';
import { Palette, Accessibility, Sparkles, Layout, Check } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { StatusBadge, PriorityTag } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState, SkeletonCard } from '@/components/EmptyState';
import { ApplicationStatus, Priority } from '@/types';

export default function UISystemPage() {
  const statuses: ApplicationStatus[] = ['wishlist', 'applied', 'interview', 'offer', 'rejected'];
  const priorities: Priority[] = ['high', 'medium', 'low'];

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-8 max-w-4xl"
      >
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">UI System</h1>
          <p className="text-muted-foreground">Component patterns, colors, and accessibility guidelines</p>
        </div>

        {/* Color System */}
        <Card className="glass border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-primary" />
              Status Colors
            </CardTitle>
            <CardDescription>
              Vibrant yet sophisticated colors for each application status
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-3">
              {statuses.map((status) => (
                <StatusBadge key={status} status={status} size="lg" />
              ))}
            </div>
            
            <div className="grid grid-cols-5 gap-3 pt-4">
              {statuses.map((status) => (
                <div key={status} className="text-center">
                  <div className={`h-16 rounded-lg status-${status} flex items-center justify-center`}>
                    <span className="text-xs font-medium capitalize">{status}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 capitalize">{status}</p>
                </div>
              ))}
            </div>

            <div className="bg-muted/30 rounded-lg p-4 mt-4">
              <h4 className="text-sm font-medium mb-2">Color Guidelines</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• <strong>Wishlist (Cyan):</strong> Cool, aspirational - jobs you're interested in</li>
                <li>• <strong>Applied (Amber):</strong> Warm, active - waiting for response</li>
                <li>• <strong>Interview (Purple):</strong> Energetic, exciting - in progress</li>
                <li>• <strong>Offer (Green):</strong> Success, positive - congratulations!</li>
                <li>• <strong>Rejected (Red):</strong> Muted, respectful - not a match</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Priority Indicators */}
        <Card className="glass border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Priority Indicators
            </CardTitle>
            <CardDescription>
              Visual priority indicators with glow effects
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-6">
              {priorities.map((priority) => (
                <div key={priority} className="flex items-center gap-3">
                  <PriorityTag priority={priority} showLabel />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Buttons */}
        <Card className="glass border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layout className="h-5 w-5 text-primary" />
              Button Variants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link</Button>
            </div>
            <div className="flex flex-wrap gap-3 mt-4">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon"><Check className="h-4 w-4" /></Button>
            </div>
          </CardContent>
        </Card>

        {/* Empty States */}
        <Card className="glass border-border">
          <CardHeader>
            <CardTitle>Empty States</CardTitle>
            <CardDescription>
              Beautiful empty states for first-time users
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border border-border rounded-xl">
              <EmptyState
                icon={<Sparkles className="h-10 w-10" />}
                title="Nothing Here Yet"
                description="This is an example empty state with a beautiful glow effect and smooth animations."
                action={<Button>Take Action</Button>}
                className="py-12"
              />
            </div>
          </CardContent>
        </Card>

        {/* Skeleton Loaders */}
        <Card className="glass border-border">
          <CardHeader>
            <CardTitle>Skeleton Loaders</CardTitle>
            <CardDescription>
              Loading states that maintain layout
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="max-w-sm">
              <SkeletonCard />
            </div>
          </CardContent>
        </Card>

        {/* Accessibility */}
        <Card className="glass border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Accessibility className="h-5 w-5 text-primary" />
              Accessibility Guidelines
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-sm">
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-medium mb-2">Keyboard Navigation</h4>
                <ul className="text-muted-foreground space-y-1">
                  <li>• All interactive elements are focusable with Tab</li>
                  <li>• Drag & drop has keyboard alternatives via "Move to" dropdown</li>
                  <li>• Modals and drawers can be closed with Escape</li>
                  <li>• Focus is trapped within modals when open</li>
                </ul>
              </div>
              
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-medium mb-2">Screen Reader Support</h4>
                <ul className="text-muted-foreground space-y-1">
                  <li>• All buttons have aria-labels</li>
                  <li>• Status changes announced via live regions</li>
                  <li>• Form inputs have proper labels</li>
                  <li>• Images have alt text</li>
                </ul>
              </div>
              
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-medium mb-2">Color Contrast</h4>
                <ul className="text-muted-foreground space-y-1">
                  <li>• All text meets WCAG AA contrast requirements</li>
                  <li>• Status colors tested for colorblind accessibility</li>
                  <li>• Interactive states have visible focus indicators</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* UX Decisions */}
        <Card className="glass border-border">
          <CardHeader>
            <CardTitle>UX Decisions</CardTitle>
            <CardDescription>
              Design choices and rationale
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-sm">
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-medium mb-2">Cognitive Load Reduction</h4>
                <p className="text-muted-foreground">
                  Cards show only essential info (company, role, next event, priority). Full details are accessed via the drawer, reducing visual clutter on the main board.
                </p>
              </div>
              
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-medium mb-2">Status-Based Color Coding</h4>
                <p className="text-muted-foreground">
                  Each status has a distinct, meaningful color that remains readable and professional. Colors are consistent across badges, column headers, and calendar events.
                </p>
              </div>
              
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-medium mb-2">Progressive Disclosure</h4>
                <p className="text-muted-foreground">
                  Information is revealed progressively: overview on cards → full details in drawer → timeline and events in tabs. This prevents overwhelming users with too much data at once.
                </p>
              </div>
              
              <div className="bg-muted/30 rounded-lg p-4">
                <h4 className="font-medium mb-2">Micro-interactions</h4>
                <p className="text-muted-foreground">
                  Smooth animations provide feedback: card hover effects, drag shadows, staggered list animations, and glow effects make the interface feel responsive and polished.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AppShell>
  );
}
