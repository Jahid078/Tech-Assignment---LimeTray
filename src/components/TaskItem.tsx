import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { type Task, useTaskContext } from '../context/TaskContext';

interface TaskItemProps {
    task: Task;
    index: number;
}

const TaskItem: React.FC<TaskItemProps> = React.memo(({ task, index }) => {
    const { toggleTask, deleteTask } = useTaskContext();

    return (
        <Draggable draggableId={task.id} index={index}>
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={`task-item ${task.completed ? 'completed' : ''} ${snapshot.isDragging ? 'dragging' : ''
                        }`}
                    style={{
                        ...provided.draggableProps.style,
                    }}
                >
                    <div className="task-content" onClick={() => toggleTask(task.id)}>
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => toggleTask(task.id)}
                            className="task-checkbox"
                        />
                        <span className="task-text">{task.text}</span>
                    </div>
                    <button
                        className="delete-btn"
                        onClick={(e) => {
                            e.stopPropagation();
                            deleteTask(task.id);
                        }}
                        aria-label="Delete task"
                    >
                        &times;
                    </button>
                </div>
            )}
        </Draggable>
    );
});

export default TaskItem;
