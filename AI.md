# AI Development Guidelines

This document provides context and guidelines for AI assistants working with this project.

## Project Structure

```
src/
├── components/        # React components organized by feature
│   ├── common/       # Shared/reusable components
│   ├── layouts/      # Layout components
│   ├── projects/     # Project management components
│   └── ui/          # UI components (buttons, cards, etc.)
├── hooks/           # Custom React hooks
├── lib/            # Utilities and helpers
├── pages/          # Route pages
└── __tests__/      # Test files
```

## Coding Standards

1. Use TypeScript for all new code
2. Follow React 19 best practices
3. Implement proper ARIA attributes for accessibility
4. Use functional components with hooks
5. Implement proper error boundaries
6. Use CSS modules or Tailwind for styling

## Component Guidelines

1. Keep components focused and single-responsibility
2. Use proper TypeScript interfaces for props
3. Implement proper error handling
4. Add ARIA labels for accessibility
5. Use proper semantic HTML elements

## State Management

1. Use React hooks for local state
2. Implement proper context providers where needed
3. Keep state close to where it's used

## Testing

1. Write tests for new components
2. Test accessibility features
3. Test error states
4. Test responsive behavior

## Performance

1. Implement proper memoization
2. Use proper lazy loading
3. Optimize bundle size
4. Follow React performance best practices

## Documentation

1. Document complex logic
2. Add JSDoc comments for functions
3. Keep README updated
4. Document any non-obvious implementations

## Git Workflow

1. Use meaningful commit messages
2. Follow conventional commits
3. Create focused pull requests
4. Add proper documentation updates

## Dependencies

1. Keep dependencies up to date
2. Use proper versioning
3. Minimize bundle size
4. Use only necessary dependencies
