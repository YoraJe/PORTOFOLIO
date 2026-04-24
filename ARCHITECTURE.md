# Immersive Internship Portfolio - Architecture Document

## Overview

The Immersive Internship Portfolio is a full-stack web application that transforms traditional internship logging into an interactive, visually stunning experience. The application combines React 19 + Tailwind CSS 4 on the frontend with Express 4 + tRPC 11 on the backend, leveraging Manus OAuth for authentication and a MySQL database for persistence.

## Technology Stack

**Frontend:**
- React 19 with TypeScript
- Tailwind CSS 4 for styling
- Framer Motion for animations
- Recharts for data visualization
- Google Maps API (via Manus proxy) for location mapping
- Lucide React for icons
- Wouter for routing

**Backend:**
- Express 4 for HTTP server
- tRPC 11 for type-safe RPC
- Drizzle ORM for database access
- MySQL 2 for database driver
- Manus OAuth for authentication
- LLM integration for recruiter mode

**Infrastructure:**
- Manus platform for hosting and OAuth
- S3 storage for media files
- MySQL database for data persistence

## Database Schema

### Core Tables

**internships**
- `id` (int, PK): Unique identifier
- `title` (varchar): Internship position title
- `company` (varchar): Company name
- `location` (varchar): Geographic location
- `latitude` (decimal): Map latitude coordinate
- `longitude` (decimal): Map longitude coordinate
- `startDate` (timestamp): Internship start date
- `endDate` (timestamp): Internship end date
- `description` (text): Company/role description
- `philosophy` (text): Work philosophy for this internship
- `themeColor` (varchar): Primary brand color (hex)
- `themeAccent` (varchar): Accent color (hex)
- `backgroundGradient` (text): CSS gradient for dynamic background
- `logoUrl` (varchar): Company logo URL
- `createdAt` (timestamp): Record creation timestamp
- `updatedAt` (timestamp): Last update timestamp

**dailyLogs**
- `id` (int, PK): Unique identifier
- `internshipId` (int, FK): Reference to internship
- `date` (date): Log date
- `attended` (boolean): Whether work was attended
- `reason` (text): Reason if not attended
- `notes` (text): Daily notes/accomplishments
- `obstacles` (boolean): Whether obstacles were encountered
- `obstacleDetails` (text): Details about obstacles
- `mood` (enum): Emotional state (happy, neutral, sad, frustrated, energized)
- `moodNote` (text): Optional note with mood
- `createdAt` (timestamp): Record creation timestamp
- `updatedAt` (timestamp): Last update timestamp

**tasks**
- `id` (int, PK): Unique identifier
- `dailyLogId` (int, FK): Reference to daily log
- `title` (varchar): Task title
- `description` (text): Task description
- `completed` (boolean): Completion status
- `priority` (enum): Priority level (low, medium, high)
- `dueDate` (timestamp): Task due date
- `createdAt` (timestamp): Record creation timestamp
- `updatedAt` (timestamp): Last update timestamp

**kudos**
- `id` (int, PK): Unique identifier
- `dailyLogId` (int, FK): Reference to daily log
- `visitorId` (varchar): Anonymous visitor identifier (session-based)
- `count` (int): Number of kudos given
- `createdAt` (timestamp): Record creation timestamp

**guestbookEntries**
- `id` (int, PK): Unique identifier
- `dailyLogId` (int, FK): Reference to daily log
- `visitorName` (varchar): Visitor name (optional)
- `comment` (text): Guestbook comment
- `approved` (boolean): Admin approval status
- `createdAt` (timestamp): Record creation timestamp
- `updatedAt` (timestamp): Last update timestamp

**achievements**
- `id` (int, PK): Unique identifier
- `internshipId` (int, FK): Reference to internship
- `title` (varchar): Achievement title
- `description` (text): Achievement description
- `date` (date): Achievement date
- `impact` (text): Quantified impact statement
- `recruiterHighlight` (boolean): Whether to highlight in recruiter mode
- `createdAt` (timestamp): Record creation timestamp

## Frontend Architecture

### Component Hierarchy

```
App
├── Home (Landing Page)
├── Internship (Entry Experience)
│   ├── ParallaxHero
│   ├── WorldMap
│   │   └── CaseStudyCard (expandable)
│   └── Navigation
└── InternshipDetail (Expanded View)
    ├── DynamicBackground
    ├── DetailHeader
    ├── BentoGrid
    │   ├── TaskManager
    │   ├── MoodTracker
    │   └── PomodoroTimer
    ├── ScrollLinkedTimeline
    ├── RecruiterModeToggle
    ├── GuestbookSection
    └── KudosDisplay
```

### Key Components

**ParallaxHero:** Full-screen parallax section with animated typography displaying the work philosophy statement. Uses Framer Motion for entrance animations and scroll-based parallax effects.

**WorldMap:** Interactive Google Maps component displaying internship location pins. Each pin is clickable and triggers case study card expansion.

**CaseStudyCard:** Expandable card component that smoothly transitions from map view to full-screen detail view using iOS App Store-style animation. Includes photo gallery preview on hover.

**BentoGrid:** Asymmetric grid layout system that arranges three widgets (Task Manager, Mood Tracker, Pomodoro Timer) in a visually interesting, non-uniform pattern.

**ScrollLinkedTimeline:** Animated timeline that reveals achievements as the user scrolls through the detail view. Uses Intersection Observer API for scroll-linked animations.

**RecruiterModeToggle:** Admin-only toggle that activates LLM-powered content highlighting. Displays recruiter-focused achievements and talking points.

**CommandPalette:** Ctrl+K triggered command palette (admin-only) for rapid log entry and navigation.

### State Management

- **React Context:** Authentication state via `useAuth()` hook
- **tRPC Hooks:** Data fetching and mutations via `trpc.*.useQuery/useMutation`
- **Local Component State:** UI state (expanded cards, modal visibility, form data)

## Backend Architecture

### tRPC Router Structure

```
appRouter
├── auth
│   ├── me
│   └── logout
├── internships
│   ├── list (public)
│   ├── getById (public)
│   ├── create (admin)
│   ├── update (admin)
│   └── delete (admin)
├── dailyLogs
│   ├── list (public)
│   ├── getByDate (public)
│   ├── create (admin)
│   ├── update (admin)
│   └── delete (admin)
├── tasks
│   ├── list (admin)
│   ├── create (admin)
│   ├── update (admin)
│   └── delete (admin)
├── kudos
│   ├── add (public)
│   └── getCount (public)
├── guestbook
│   ├── list (public)
│   ├── create (public)
│   ├── approve (admin)
│   └── delete (admin)
├── recruiterMode
│   ├── analyze (admin)
│   └── getHighlights (public)
└── system
    └── notifyOwner (admin)
```

### Authentication & Authorization

- **OAuth Flow:** Manus OAuth handles user authentication with automatic session cookie management
- **Admin Detection:** Users with `role === 'admin'` get access to protected procedures
- **Protected Procedures:** Use `protectedProcedure` to gate admin-only operations
- **Public Procedures:** Use `publicProcedure` for visitor-accessible data

## Styling & Design System

### Typography System

**Display Font (Serif):** Playfair Display for editorial/display text
- H1: 48px (desktop), 32px (mobile), weight 700
- H2: 36px (desktop), 24px (mobile), weight 700
- Section titles and hero text

**Body Font (Sans-serif):** Poppins for body and UI text
- Body: 16px, weight 400
- UI elements, descriptions, navigation

**Data Font (Monospace):** IBM Plex Mono for log/data content
- Technical details, timestamps, code snippets
- 14px, weight 400

### Color System

**Base Colors:**
- Background: Off-white (#FAFAFA)
- Foreground: Deep charcoal (#1A1A1A)
- Card: White (#FFFFFF)
- Border: Light gray (#E5E5E5)

**Semantic Colors:**
- Primary/Accent: Dynamic per-company (configured in internship record)
- Success: Green (#10B981)
- Warning: Amber (#F59E0B)
- Error: Red (#EF4444)

**Per-Company Theming:**
- Each internship has `themeColor`, `themeAccent`, and `backgroundGradient` fields
- Dynamic CSS variable injection updates the entire detail view theme
- Smooth transitions between theme changes

### Animation Principles

- **Entrance Animations:** Staggered fade-in + slide-up (300-500ms)
- **Hover Effects:** Smooth scale (1.02x), shadow depth increase (200-300ms)
- **Card Expansion:** iOS-style fluid animation with no jarring reloads
- **Scroll Animations:** Parallax on hero, fade-in on timeline items
- **Micro-interactions:** Confetti on task completion, smooth state transitions

## LLM Integration (Recruiter Mode)

### Flow

1. Admin activates Recruiter Mode toggle
2. Frontend sends internship logs to backend `recruiterMode.analyze` procedure
3. Backend invokes LLM with structured prompt to extract:
   - Key achievements and accomplishments
   - Quantified impact statements (e.g., "Improved performance by 20%")
   - HR-tailored talking points
   - Suggested interview questions
4. LLM response is processed and stored in `achievements` table with `recruiterHighlight` flag
5. Frontend displays highlighted content with visual emphasis

### Prompt Structure

The LLM receives:
- Full internship description and philosophy
- All daily logs with tasks, moods, and notes
- Existing achievements (if any)
- Request to identify and highlight recruiter-relevant content

The LLM returns structured JSON with:
- `achievements`: Array of key accomplishments
- `quantifiedImpact`: Array of measurable results
- `talkingPoints`: Array of HR-friendly summary statements
- `interviewQuestions`: Array of suggested interview questions

## Performance Considerations

### Frontend Optimization

- **Code Splitting:** Route-based code splitting via Vite
- **Image Optimization:** Lazy loading for gallery images
- **Animation Performance:** GPU-accelerated transforms via Framer Motion
- **Bundle Size:** Tree-shaking unused dependencies

### Backend Optimization

- **Database Indexing:** Indexes on foreign keys and frequently queried fields
- **Query Optimization:** Efficient Drizzle ORM queries with proper joins
- **Caching:** tRPC query caching for frequently accessed data
- **Rate Limiting:** Prevent abuse of LLM integration and kudos endpoints

## Security Considerations

- **Authentication:** OAuth via Manus platform
- **Authorization:** Role-based access control (admin vs. user)
- **CSRF Protection:** Automatic via Express session cookies
- **Input Validation:** Zod schema validation on all tRPC inputs
- **SQL Injection Prevention:** Drizzle ORM parameterized queries
- **XSS Prevention:** React's built-in JSX escaping
- **Rate Limiting:** Implement on public endpoints (kudos, guestbook)

## Deployment Architecture

The application is deployed on the Manus platform with:
- Frontend served via Vite build
- Backend running on Node.js with Express
- Database: MySQL managed by Manus
- OAuth: Manus OAuth service
- Storage: S3 for media files
- LLM: Manus built-in LLM service

## Future Enhancements

- **Real-time Updates:** WebSocket integration for live kudos counts
- **Export Functionality:** PDF/DOCX export of internship reports
- **Analytics:** Visitor analytics and engagement metrics
- **Notifications:** Real-time notifications for guestbook comments
- **Social Sharing:** Share individual achievements on social media
- **Multi-language Support:** Internationalization for global audience
