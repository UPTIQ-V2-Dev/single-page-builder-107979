# Single Page HTML App Implementation Plan

## Tech Stack
- **React 19** with TypeScript
- **Vite** for build tooling
- **shadcn/ui** components (pre-installed)
- **Tailwind v4** for styling
- **React Query** for state management
- **React Hook Form** with Zod validation

## Single Page Structure

### Main App Component (`src/App.tsx`)
- Root component with single page layout
- Header/navigation section
- Main content area
- Footer section
- Theme provider integration (next-themes)

### Core Components to Implement

#### 1. Layout Components
- **Header** (`src/components/Header.tsx`)
  - Logo/branding
  - Navigation menu (using shadcn menubar)
  - Theme toggle button
  - Mobile hamburger menu

- **Layout** (`src/components/Layout.tsx`)
  - Main container with responsive grid
  - Sidebar for navigation (if needed)
  - Content wrapper

#### 2. Content Sections
- **Hero Section** (`src/components/sections/HeroSection.tsx`)
  - Welcome message
  - Call-to-action buttons
  - Using shadcn button, card components

- **Features Section** (`src/components/sections/FeaturesSection.tsx`)
  - Feature cards grid
  - Icons from lucide-react
  - Using shadcn card, badge components

- **Content Section** (`src/components/sections/ContentSection.tsx`)
  - Main application content
  - Interactive elements
  - Form components if needed

#### 3. UI Components
- **ThemeToggle** (`src/components/ThemeToggle.tsx`)
  - Dark/light mode switcher
  - Using next-themes and shadcn switch

- **MobileMenu** (`src/components/MobileMenu.tsx`)
  - Responsive navigation
  - Using shadcn sheet component

### Utilities & Services

#### Utils (`src/lib/`)
- **utils.ts** - Already exists, extend as needed
- **constants.ts** - App constants and configuration

#### Hooks (`src/hooks/`)
- **use-mobile.ts** - Already exists for responsive design
- **use-theme.ts** - Theme management hook (if needed)

#### Services (`src/services/`)
- **api.ts** - API client setup (already exists)
- Extend for any external data fetching

### Types (`src/types/`)
- **app.ts** - Application-specific types
- **ui.ts** - UI component prop types
- Extend existing api.ts and user.ts as needed

### Styling
- **src/styles/index.css** - Global styles with Tailwind v4
- **src/styles/base.css** - Base component styles
- Custom CSS variables for theming

### State Management
- React Query for server state
- React Context for global UI state
- Local component state with React hooks

## Authentication Pages

### Login Page (`src/pages/LoginPage.tsx`)
- Login form with email/password fields
- Form validation using React Hook Form + Zod
- Integration with auth service
- Responsive design for all devices
- Theme-aware styling
- Redirect to dashboard/home after successful login

### Authentication Flow
- Protected routes requiring login
- Automatic token refresh handling
- Logout functionality
- Redirect handling for unauthenticated users

## Implementation Order

1. **Authentication Setup**
   - Implement Login page with form validation
   - Setup React Router for navigation
   - Configure protected routes
   - Implement login/logout flow

2. **Setup & Layout**
   - Configure Layout component structure  
   - Implement Header with navigation
   - Setup theme provider and toggle

3. **Content Sections**
   - Build Hero section with CTAs
   - Create Features section with cards
   - Implement main Content section

4. **Responsive Design**
   - Mobile menu implementation
   - Responsive breakpoints
   - Touch-friendly interactions

5. **Styling & Polish**
   - Apply consistent theming
   - Animations and transitions
   - Accessibility improvements

## Key Features
- Fully responsive single page design
- Dark/light theme support
- Modern React 19 patterns
- Type-safe with TypeScript
- Accessible UI components
- Mobile-first approach
- Fast Vite development experience

## Testing Strategy
- Component unit tests with Vitest
- Integration tests for user flows
- Visual regression tests
- Accessibility testing