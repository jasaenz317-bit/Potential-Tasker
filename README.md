# TaskFlow - Simple To-Do App

A clean, minimal to-do application for organizing tasks and boosting productivity.

## Features

- **Add Tasks** - Create new tasks with an intuitive input field
- **Due Dates & Times** - Set optional due dates and times for each task
- **Complete Tasks** - Toggle task completion with a single click
- **Delete Tasks** - Remove tasks you no longer need
- **Filter Views** - Switch between All, Active, and Completed tasks
- **Clear Completed** - Bulk remove all finished tasks
- **Responsive Design** - Works seamlessly on desktop and mobile
- **Smooth Animations** - Polished micro-interactions for a delightful experience

## Tech Stack

- **React 19** - UI framework with hooks for state management
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS v4** - Utility-first styling
- **Framer Motion** - Smooth animations and transitions
- **Radix UI** - Accessible component primitives
- **Wouter** - Lightweight client-side routing
- **date-fns** - Date formatting utilities
- **Lucide React** - Beautiful icon library

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev:client
   ```

3. Open your browser to `http://localhost:5000`

## Project Structure

```
client/
├── src/
│   ├── components/ui/   # Reusable UI components
│   ├── pages/           # Page components
│   │   └── home.tsx     # Main to-do app page
│   ├── App.tsx          # App router and providers
│   ├── index.css        # Global styles and design tokens
│   └── main.tsx         # Entry point
└── index.html           # HTML template
```

## License

MIT
