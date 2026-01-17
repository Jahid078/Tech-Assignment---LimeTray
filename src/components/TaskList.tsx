import React from 'react';
import { DragDropContext, Droppable, type DropResult } from '@hello-pangea/dnd';
import { useTaskContext } from '../context/TaskContext';
import TaskItem from './TaskItem';
import FilterBar from './FilterBar';

const TaskList: React.FC = () => {
    const { tasks, filter, reorderTasks } = useTaskContext();

    const filteredTasks = tasks.filter((task) => {
        if (filter === 'completed') return task.completed;
        if (filter === 'pending') return !task.completed;
        return true;
    });

    const onDragEnd = (result: DropResult) => {
        if (!result.destination) return;
        if (filter !== 'all') return; // Should not happen if drag is disabled

        const sourceIndex = result.source.index;
        const destinationIndex = result.destination.index;

        if (sourceIndex === destinationIndex) return;

        const newTasks = Array.from(tasks);
        const [reorderedItem] = newTasks.splice(sourceIndex, 1);
        newTasks.splice(destinationIndex, 0, reorderedItem);

        reorderTasks(newTasks);
    };

    const isDragEnabled = filter === 'all';

    return (
        <div className="task-list-container">
            <div className="list-header">
                <h2>Your Tasks ({filteredTasks.length})</h2>
                <FilterBar />
            </div>

            <DragDropContext onDragEnd={onDragEnd}>
                <Droppable droppableId="tasks" isDropDisabled={!isDragEnabled}>
                    {(provided) => (
                        <div
                            className="task-list"
                            {...provided.droppableProps}
                            ref={provided.innerRef}
                        >
                            {filteredTasks.length > 0 ? (
                                filteredTasks.map((task, index) => (
                                    <TaskItem
                                        key={task.id}
                                        task={task}
                                        index={index}
                                    // If drag is disabled, we still pass index, but Draggable might need isDragDisabled prop?
                                    // TaskItem wraps Draggable. We can pass a prop to TaskItem or handle it there.
                                    // But Draggable has isDragDisabled prop.
                                    />
                                ))
                            ) : (
                                <div className="empty-state">
                                    No tasks found.
                                </div>
                            )}
                            {provided.placeholder}
                        </div>
                    )}
                </Droppable>
            </DragDropContext>
        </div>
    );
};

export default TaskList;
