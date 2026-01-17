# Advanced Task Manager App

A feature-rich Task Manager application built with React, Vite, and TypeScript.

## Features

### Basic Features
- **Add Tasks**: Create new tasks with validation (prevents empty tasks).
- **Manage Tasks**: Mark as completed or delete tasks.
- **Filter**: View All, Completed, or Pending tasks.
- **Persistence**: Tasks are saved to Local Storage automatically.

### Advanced Features
- **Drag and Drop**: Reorder tasks using `react-beautiful-dnd` (@hello-pangea/dnd).
- **Dark Mode**: Toggle between Light and Dark themes (persisted).
- **Performance**: Optimized with `React.memo` and `useCallback`.
- **Responsive**: Mobile-first design.
- **Animations**: Smooth transitions for adding/deleting tasks and hovering.

## Tech Stack
- **Framework**: React 19 + Vite
- **Language**: TypeScript
- **Styling**: Vanilla CSS (CSS Variables for Theming)
- **State Management**: Context API + useReducer
- **Drag & Drop**: @hello-pangea/dnd

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Locally**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## Folder Structure
- `src/components`: UI Components (TaskForm, TaskList, TaskItem, etc.)
- `src/context`: Global State (TaskContext)
- `src/hooks`: Custom Hooks (useLocalStorage)
- `src/styles`: CSS Styling
