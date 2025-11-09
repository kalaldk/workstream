# Project Dashboard

A modern, responsive project management dashboard built with React 18, TypeScript, and Vite.


## 🚀 Features

- **Project List View**: Display all projects with advanced search and status filter functionality
- **Status Filtering**: Filter projects by status (Active, Completed, On Hold, or All)
- **Smart Date Display**: Shows days remaining, overdue status, and formatted dates with visual indicators
- **Auto-Hide Navbar**: Navbar automatically hides on scroll down and reappears on scroll up with smooth transitions
- **Responsive Dashboard Layout**: Professional layout that adapts beautifully to all screen sizes
  - Mobile: "+ New" button appears beside "Projects" title
  - Desktop: Standard layout with button on the right
- **Project Detail View**: Detailed view of individual projects with team information and progress tracking
- **Team Management**: Team members with Indian names, roles, and profile picture initials
- **Real-time Search**: Filter projects by name, description, or team members
- **Dark/Light/System Theme**: Beautiful theme toggle with smooth transitions (bottom-right corner)
- **Smooth Animations**: Professional shimmer effects, fade-in, and slide animations
- **Accessibility**: ARIA labels, keyboard navigation, and semantic HTML
- **Custom Hooks**: Clean state management with `useProjects` hook
- **Routing**: Client-side routing with React Router v6
- **Testing**: Comprehensive test coverage with Vitest and React Testing Library

## 📦 Tech Stack

- **React 18+** - Modern React with hooks
- **TypeScript** - Type-safe code
- **Vite** - Fast build tool and dev server
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality UI components
- **next-themes** - Theme management (dark/light/system mode)
- **Vitest** - Fast unit testing
- **React Testing Library** - User-centric testing
- **Lucide React** - Beautiful icon library
- **date-fns** - Modern date utility library for date formatting and calculations

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ProjectCard.tsx  # Individual project card with shimmer effects
│   ├── ProjectList.tsx  # Grid of project cards
│   ├── SearchBar.tsx    # Search input component
│   ├── TaskList.tsx     # Task list component
│   ├── ThemeToggle.tsx  # Dark/light/system theme switcher
│   └── ui/              # shadcn/ui components
├── hooks/              # Custom React hooks
│   └── useProjects.ts  # Project data management
├── pages/              # Route pages
│   ├── ListPage.tsx    # Main project list view
│   ├── DetailPage.tsx  # Project detail view
│   └── NotFound.tsx    # 404 page
├── __tests__/          # Test files
│   └── ProjectsList.test.tsx
└── App.tsx             # Main app component with routing and theme provider
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ and npm installed
- Git (optional)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/kalaldk/project-dashboard.git
cd project-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run lint` - Run ESLint

## 🧪 Testing

The project includes comprehensive tests using Vitest and React Testing Library. Tests cover:

- Component rendering
- Search/filter functionality
- Empty states
- Accessibility features
- User interactions

Run tests with:
```bash
npm run test
```

## ♿ Accessibility Features

- Semantic HTML elements (`<main>`, `<header>`, `<nav>`)
- ARIA labels for interactive elements
- ARIA live regions for dynamic content updates
- Keyboard navigation support
- Focus management
- Screen reader friendly
- Theme toggle with accessible dropdown menu
- Color scheme attributes for proper browser rendering

## 🎨 Design System

The app uses a modern design system with:

- **Standard Professional Colors**: Blue primary, green success, amber warning, red destructive
- **Dark/Light Mode**: Full theme support with system preference detection
- **Smooth Animations**: Shimmer hover effects, fade-in, and slide animations
- **Card-based Layouts**: Consistent card sizing with subtle shadows and borders
- **Status-based Colors**: Visual indicators matching project status (active=blue, completed=green, on-hold=gray)
- **Date Color Coding**: 
  - Red for overdue tasks
  - Amber for tasks due today or within 3 days
  - Green for completed projects
  - Default for normal dates
- **Team Member Display**: Profile picture initials show only names (not roles), with roles displayed in text
- **Responsive Grid System**: Perfectly aligned cards across all screen sizes
- **Consistent Spacing**: Professional typography and spacing system
- **Gradient Backgrounds**: Modern gradient backgrounds with backdrop blur effects

## 📱 Responsive Design

The dashboard is fully responsive and works beautifully on:

- **Mobile devices (320px+)**: Optimized layout with "+ New" button beside the title
- **Tablets (768px+)**: Adaptive layout with improved spacing
- **Desktops (1024px+)**: Full-featured layout with all controls visible
- **Large screens (1400px+)**: Maximum width containers for optimal viewing

### Mobile-First Features

- **Auto-Hide Navbar**: Navbar automatically hides when scrolling down and reappears when scrolling up
- **Smart Button Placement**: On mobile (max-width: 768px), the "+ New" button appears directly beside the "Projects" title
- **Touch-Optimized**: All interactive elements are sized appropriately for touch interactions
- **Smooth Transitions**: 300ms transitions for all UI state changes

## 🔄 State Management

State is managed using React hooks and a custom `useProjects` hook that:

- Provides mock project data with Indian team member names and roles
- Implements advanced filtering logic (search + status filter)
- Exposes helper functions (getProjectById, filterProjects)
- Uses memoization for performance optimization
- Supports filtering by project status (active, completed, on-hold, all)

## 🚦 Routing Structure

- `/` - Main project list view
- `/project/:id` - Individual project detail view
- `*` - 404 Not Found page

## 🎯 Key Implementation Details

### Custom Hook Pattern

The `useProjects` hook encapsulates all project data logic:

```typescript
const { projects, getProjectById, filterProjects } = useProjects();

// Filter projects by search query and status
const filteredProjects = filterProjects(searchQuery, statusFilter);
```

The hook supports:
- **Search Filtering**: Filter by project name, description, or team member names
- **Status Filtering**: Filter by project status (active, completed, on-hold, or all)
- **Combined Filtering**: Both filters work together seamlessly

### Controlled Components

All form inputs are controlled components with proper state management:

```typescript
<SearchBar value={searchQuery} onChange={setSearchQuery} />
```

### Performance Optimization

- Memoized filter results with `useMemo`
- Efficient re-renders with proper dependency arrays
- Optimized theme transitions (no flickering)
- Staggered animations for better perceived performance
- CSS-based animations for smooth 60fps performance
- Passive scroll event listeners for better scroll performance
- Optimized navbar hide/show with smooth 300ms transitions

### Theme Management

The app uses `next-themes` for seamless theme switching:

```typescript
<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
  {/* Your app */}
</ThemeProvider>
```

- **Light Mode**: Clean, professional white backgrounds
- **Dark Mode**: Modern dark slate backgrounds with proper contrast
- **System Mode**: Automatically follows OS preference
- **Smooth Transitions**: Fast, flicker-free theme changes

## ✨ Animations & Interactions

The app features smooth, professional animations:

- **Shimmer Effects**: Elegant hover shimmer on project cards and detail cards
- **Entrance Animations**: Fade-in and slide-up animations for cards and components
- **Staggered Animations**: Sequential animations for list items (50ms delay per item)
- **Hover Interactions**: Scale effects on buttons, badges, and icons
- **Smooth Transitions**: 300ms duration for all interactive elements
- **Theme Transitions**: Fast, flicker-free theme switching (150ms)
- **Navbar Auto-Hide**: Smooth 300ms slide animation when hiding/showing navbar on scroll
- **Date Indicators**: Color-coded date displays with smooth transitions

## 📚 Learning Resources

This project demonstrates several React best practices:

1. **Functional Components** - Modern React without classes
2. **Custom Hooks** - Reusable stateful logic
3. **TypeScript** - Type safety and better DX
4. **Testing** - User-centric testing approach
5. **Accessibility** - Building inclusive applications
6. **Performance** - Optimizing render cycles
7. **Theme Management** - Dark/light mode implementation
8. **Animations** - CSS-based smooth animations
9. **Scroll Event Handling** - Efficient scroll detection with passive listeners
10. **Responsive Design** - Mobile-first approach with adaptive layouts
11. **Date Handling** - Using date-fns for modern date operations
12. **Advanced Filtering** - Combining multiple filter criteria efficiently

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for learning or as a template for your own applications.

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Theme management with [next-themes](https://github.com/pacocoursey/next-themes)
- Date utilities with [date-fns](https://date-fns.org/)

---

**Note**: The project data is currently mocked and stored in memory. In a production environment, you would connect to a backend API.
