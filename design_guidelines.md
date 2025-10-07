# Apna Esport Support Chat Platform - Design Guidelines

## Design Approach

**Selected Approach**: Material Design System with Gaming/Esports Customization

**Justification**: This is a utility-focused support platform requiring efficient communication patterns and clear information hierarchy. Material Design provides robust chat and dashboard components while allowing heavy visual customization for the Apna Esport gaming brand.

**Key Principles**:
- Dark-first design for reduced eye strain during extended support sessions
- High contrast for readability in various lighting conditions
- Clear visual hierarchy for admin dashboard data scanning
- Instant feedback for real-time interactions

---

## Core Design Elements

### A. Color Palette

**Dark Mode Primary** (Default):
- Background: `240 10% 8%` (deep charcoal)
- Surface: `240 8% 12%` (elevated panels)
- Surface Elevated: `240 8% 16%` (cards, message bubbles)

**Brand Colors**:
- Primary: `280 70% 55%` (electric purple - for CTAs, active states)
- Secondary: `45 95% 50%` (gold - for premium accents, admin indicators)
- Accent: `175 60% 45%` (cyan - for online status, links)

**Semantic Colors**:
- Success: `142 76% 36%` (online indicators)
- Warning: `38 92% 50%` (unread badges)
- Error: `0 84% 60%` (offline/error states)

**Text**:
- Primary: `0 0% 95%` (high contrast)
- Secondary: `0 0% 65%` (metadata, timestamps)
- Muted: `0 0% 45%` (placeholders)

### B. Typography

**Font Stack**: 
- Primary: 'Inter' for UI elements (Google Fonts)
- Display: 'Rajdhani' for headers and branding (gaming aesthetic)

**Scale**:
- Display (Brand Logo): text-4xl/text-5xl, font-bold, tracking-tight
- H1 (Dashboard Title): text-3xl, font-bold
- H2 (Section Headers): text-xl, font-semibold
- Body (Messages): text-base, font-normal
- Small (Timestamps): text-sm, font-normal
- XSmall (Status): text-xs, font-medium

### C. Layout System

**Spacing Primitives**: Tailwind units of **2, 4, 8, 12, 16** (p-2, gap-4, h-8, mb-12, py-16)

**Grid Structure**:
- Admin Dashboard: Three-column layout (256px sidebar | flex-1 user list | flex-1 chat)
- User Chat: Single column, full viewport height
- Max content width: max-w-screen-2xl for ultra-wide displays

**Responsive Breakpoints**:
- Mobile: Stack vertically, single view navigation
- Tablet (md:): Two-column (user list + chat)
- Desktop (lg:): Full three-column admin layout

### D. Component Library

**Navigation & Header**:
- Fixed top bar: h-16, backdrop-blur-md, border-b border-white/10
- Logo placement: left, h-8 with purple glow effect
- User profile: right, with online indicator dot
- Dark background with subtle gradient overlay

**Admin Dashboard - User List**:
- User cards: p-4, rounded-lg, hover:bg-surface-elevated transition
- Avatar: 40px circle with colored ring for online status (green ring = online)
- Unread badge: absolute top-right, bg-warning, rounded-full px-2
- Last message preview: truncate, text-muted, text-sm
- Sort indicators: arrow icons, text-accent

**Chat Interface - Message Bubbles**:
- User messages: bg-primary/20, border-l-2 border-primary, ml-auto, max-w-2xl
- Admin messages: bg-surface-elevated, border-l-2 border-secondary
- Padding: p-4, rounded-2xl (rounded-bl-none for admin, rounded-br-none for user)
- Timestamps: text-xs text-muted, mt-1
- Seen indicator: checkmark icon, text-accent, animate-in

**File Attachments**:
- Image preview: rounded-lg, max-h-64, cursor-pointer
- Video thumbnail: with play button overlay (⏵ icon, bg-black/60)
- PDF preview: document icon with filename, download button
- Loading state: skeleton with pulse animation

**Input & Forms**:
- Message composer: fixed bottom, p-4, backdrop-blur-md, border-t border-white/10
- Text input: bg-surface-elevated, rounded-full, px-6 py-3, focus:ring-2 ring-primary
- Send button: bg-primary, rounded-full, p-3, hover:bg-primary/80
- File upload button: icon button, bg-surface, rounded-full

**Status Indicators**:
- Online: 8px dot, bg-success, absolute top-right of avatar, ring-2 ring-background
- Typing indicator: three bouncing dots animation, text-accent
- Last seen: text-xs text-muted, "Last seen X mins ago"

**Admin Controls**:
- Mark seen button: bg-secondary/20 text-secondary, rounded-md px-4 py-2
- Filter toggles: pill-shaped, bg-surface-elevated, active:bg-primary/20
- Search bar: bg-surface, rounded-full, w-full, mb-4

### E. Real-time Feedback

**Animations** (Use sparingly):
- Message send: slide-in-right animation, 200ms
- New message receive: slide-in-left + subtle bounce
- Typing indicator: dots fade-in-out loop
- File upload: progress bar with primary color fill
- Online status: ping animation on status dot (1.5s interval)

**Micro-interactions**:
- Button press: scale-95 transform on active state
- Message hover: subtle bg opacity increase
- Attachment preview: scale-105 on hover with shadow

---

## Accessibility & Dark Mode

- Maintain WCAG AA contrast ratios (4.5:1 for text)
- All interactive elements: min-height 44px for touch targets
- Focus states: 2px ring in accent color with offset
- Keyboard navigation: visible focus indicators, logical tab order
- Screen reader labels on icon-only buttons
- Dark mode is default; consider light mode toggle for user preference

---

## Gaming Brand Elements

- Subtle scan-line texture overlay on header (opacity: 5%)
- Glow effects on primary buttons using box-shadow with purple/gold
- Sharp, angular message bubble corners (except where rounded for direction)
- Monospace font for technical data (file sizes, timestamps in admin view)
- Neon accent lines: 1px borders with glow on hover states