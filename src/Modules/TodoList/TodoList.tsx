import styles from './style.module.scss';
import Add from '../../assets/icons/add.svg?react';
import { AddEditTaskModal } from '../../Components/AddEditTaskModal/AddEditTaskModal';
import { Button } from '../../ui/Button/Button';
import { DeleteModal } from '../../Components/DeleteModal/DeleteModal';
import { TaskCard } from '../../Components/TaskCard/TaskCard';
import { taskList, Task } from '../../serverData/taskList';
import { useState } from 'react';
import { Prioroty, Status } from '../../serverData/types';

export type TaskPayload = {
  title: string;
  priority: Prioroty;
};

export const TodoList = () => {
  const [tasks, setTasks] = useState<Task[]>(taskList);
  const [showAddEditModal, setShowAddEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const handleSaveTask = ({ title, priority }: TaskPayload) => {
    if (taskToEdit) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskToEdit.id
            ? { ...t, title: title, priority: priority }
            : t
        )
      );
      setTaskToEdit(null);
    } else {
      const newTask: Task = {
        id: Date.now().toString(),
        title: title,
        priority: priority,
        status: Status.TODO,
        progress: 0,
      };
      setTasks((prev) => [...prev, newTask]);
    }

    setShowAddEditModal(false);
  };

  const handleConfirmDelete = () => {
    if (!taskToDelete) return;
    setTasks((prev) => prev.filter((t) => t.id !== taskToDelete.id));
    setShowDeleteModal(false);
    setTaskToDelete(null);
  };

  return (
    <>
      <div className={styles['page-wrapper']}>
        <div className={styles['top-title']}>
          <h2>Список задач</h2>
          <Button
            title="Добавить задачу"
            icon={<Add/> }
            onClick={() => {
              setTaskToEdit(null);
              setShowAddEditModal(true);
            }}
          />
        </div>
        <div className={styles['task-container']}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={() => {
                setTaskToDelete(task);
                setShowDeleteModal(true);
              }}
              onEdit={() => {
                setTaskToEdit(task);
                setShowAddEditModal(true);
              }}
            />
          ))}
        </div>
      </div>
      {showAddEditModal && (
        <AddEditTaskModal
          onClose={() => setShowAddEditModal(false)}
          onSave={handleSaveTask}
          initialData={taskToEdit || undefined}
          isEditMode={!!taskToEdit}
        />
      )}

      {showDeleteModal && (
        <DeleteModal
          onConfirm={handleConfirmDelete}
          onCancel={() => setShowDeleteModal(false)}
        />
      )}
    </>
  );
};
