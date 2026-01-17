import { TaskProvider } from './context/TaskContext'
import ThemeToggle from './components/ThemeToggle'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

function App() {
  return (
    <TaskProvider>
      <div className="app-layout">
        <header className="app-header">
          <h1>Task Manager</h1>
          <ThemeToggle />
        </header>
        <main>
          <TaskForm />
          <TaskList />
        </main>
      </div>
    </TaskProvider>
  )
}

export default App
