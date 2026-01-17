import React, { useState } from 'react';
import { useTaskContext } from '../context/TaskContext';

const TaskForm: React.FC = () => {
    const [text, setText] = useState('');
    const { addTask } = useTaskContext();
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) {
            setError('Task cannot be empty');
            return;
        }
        addTask(text);
        setText('');
        setError('');
    };

    return (
        <form onSubmit={handleSubmit} className="task-form">
            <div className="input-group">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => {
                        setText(e.target.value);
                        if (error) setError('');
                    }}
                    placeholder="Add a new task..."
                    className={error ? 'error' : ''}
                />
                <button type="submit">Add Task</button>
            </div>
            {error && <span className="error-message">{error}</span>}
        </form>
    );
};

export default TaskForm;
