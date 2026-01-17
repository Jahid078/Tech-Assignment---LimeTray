import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import useLocalStorage from '../hooks/useLocalStorage';

// Types
export interface Task {
    id: string;
    text: string;
    completed: boolean;
}

export type FilterType = 'all' | 'completed' | 'pending';

interface TaskState {
    tasks: Task[];
    filter: FilterType;
}

type TaskAction =
    | { type: 'ADD_TASK'; payload: string }
    | { type: 'DELETE_TASK'; payload: string }
    | { type: 'TOGGLE_TASK'; payload: string }
    | { type: 'SET_FILTER'; payload: FilterType }
    | { type: 'LOAD_TASKS'; payload: Task[] }
    | { type: 'REORDER_TASKS'; payload: Task[] };

interface TaskContextType extends TaskState {
    addTask: (text: string) => void;
    deleteTask: (id: string) => void;
    toggleTask: (id: string) => void;
    setFilter: (filter: FilterType) => void;
    reorderTasks: (tasks: Task[]) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
    switch (action.type) {
        case 'ADD_TASK':
            return {
                ...state,
                tasks: [...state.tasks, { id: uuidv4(), text: action.payload, completed: false }],
            };
        case 'DELETE_TASK':
            return {
                ...state,
                tasks: state.tasks.filter((task) => task.id !== action.payload),
            };
        case 'TOGGLE_TASK':
            return {
                ...state,
                tasks: state.tasks.map((task) =>
                    task.id === action.payload ? { ...task, completed: !task.completed } : task
                ),
            };
        case 'SET_FILTER':
            return { ...state, filter: action.payload };
        case 'LOAD_TASKS':
            return { ...state, tasks: action.payload };
        case 'REORDER_TASKS':
            return { ...state, tasks: action.payload };
        default:
            return state;
    }
};

export const TaskProvider = ({ children }: { children: ReactNode }) => {
    const [storedTasks, setStoredTasks] = useLocalStorage<Task[]>('tasks', []);

    const [state, dispatch] = useReducer(taskReducer, {
        tasks: storedTasks,
        filter: 'all',
    });

    // Sync state changes back to local storage
    useEffect(() => {
        setStoredTasks(state.tasks);
    }, [state.tasks, setStoredTasks]);

    // Sync local storage changes to state (if modified in another tab, or initial load overlap)
    // Actually, useLocalStorage handles initialization.
    // But if we want 2-way sync across tabs, useLocalStorage would need a storage listener.
    // The current useLocalStorage custom hook implementation does NOT listen to storage events.
    // But we can rely on initialization.

    // Also, when internal state updates (via reducer), we update Effect -> setStoredTasks.

    // Actions
    const addTask = (text: string) => dispatch({ type: 'ADD_TASK', payload: text });
    const deleteTask = (id: string) => dispatch({ type: 'DELETE_TASK', payload: id });
    const toggleTask = (id: string) => dispatch({ type: 'TOGGLE_TASK', payload: id });
    const setFilter = (filter: FilterType) => dispatch({ type: 'SET_FILTER', payload: filter });
    const reorderTasks = (tasks: Task[]) => dispatch({ type: 'REORDER_TASKS', payload: tasks });

    return (
        <TaskContext.Provider
            value={{
                ...state,
                addTask,
                deleteTask,
                toggleTask,
                setFilter,
                reorderTasks,
            }}
        >
            {children}
        </TaskContext.Provider>
    );
};

export const useTaskContext = () => {
    const context = useContext(TaskContext);
    if (!context) {
        throw new Error('useTaskContext must be used within a TaskProvider');
    }
    return context;
};
