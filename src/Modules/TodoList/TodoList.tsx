import styles from './style.module.scss';
import Add from '../../assets/icons/add.svg?react';
import { AddEditTaskModal } from '../../Components/AddEditTaskModal/AddEditTaskModal';
import { Button } from '../../ui/Button/Button';
import { DeleteModal } from '../../Components/DeleteModal/DeleteModal';
import { TaskCard } from '../../Components/TaskCard/TaskCard';
import { useState } from 'react';
import { Prioroty } from '../../serverData/types';
import { taskSlice } from '../../store/reducers/TaskSlice';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';

export type TaskPayload = {
  title: string;
  priority: Prioroty;
};

export const TodoList = () => {
  const {tasks, taskToEdit, taskToDelete} = useAppSelector(state => state.taskReducer)
  const {addTask,
    editTask,
    deleteTask,
    setTaskToEdit,
    setTaskToDelete,} = taskSlice.actions
    const dispatch = useAppDispatch()

  const [showAddEditModal, setShowAddEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);


  const handleSaveTask = ({ title, priority }: TaskPayload) => {
    if (taskToEdit) {
      dispatch(
        editTask({
          ...taskToEdit,
          title,
          priority,
        })
      )
      dispatch(setTaskToEdit(null))
    } else {
      dispatch(
        addTask({
          title,
          priority,
        })
      )
    }

    setShowAddEditModal(false);
  };

  const handleConfirmDelete = () => {
    if (!taskToDelete) return;
    dispatch(deleteTask(taskToDelete.id))
    dispatch(setTaskToDelete(null))
    setShowDeleteModal(false);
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
                dispatch(setTaskToDelete(task));
                setShowDeleteModal(true);
              }}
              onEdit={() => {
                dispatch(setTaskToEdit(task));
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
