import styles from './style.module.scss';
import Add from '../../assets/icons/add.svg?react';
import { AddEditTaskModal } from '../../Components/AddEditTaskModal/AddEditTaskModal';
import { Button } from '../../ui/Button/Button';
import { DeleteModal } from '../../Components/DeleteModal/DeleteModal';
import { TaskCard } from '../../Components/TaskCard/TaskCard';
import { Priority } from '../../serverData/types';
import { taskSlice } from '../../store/reducers/TaskSlice';
import { uiSlice } from '../../store/reducers/UISlice';
import { useTypedDispatch, useTypedSelector } from '../../hooks/redux';

export type TaskPayload = {
  title: string;
  priority: Priority;
};


export const TodoList = () => {
  const {tasks, taskToEdit, taskToDelete} = useTypedSelector(state => state.taskReducer)
  const {addTask, editTask, deleteTask, setTaskToEdit, setTaskToDelete,} = taskSlice.actions
  const {showAddEditModal, showDeleteModal} = useTypedSelector(state => state.uiReducer)
  const {setShowAddEditModal, setShowDeleteModal} = uiSlice.actions
  
  const dispatch = useTypedDispatch()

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
    dispatch(setShowAddEditModal(false));
  };

  const handleConfirmDelete = () => {
    if (!taskToDelete) return;
    dispatch(deleteTask(taskToDelete.id))
    dispatch(setTaskToDelete(null))
    dispatch(setShowDeleteModal(false));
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
              dispatch(setTaskToEdit(null));
              dispatch(setShowAddEditModal(true));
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
                dispatch(setShowDeleteModal(true));
              }}
              onEdit={() => {
                dispatch(setTaskToEdit(task));
                dispatch(setShowAddEditModal(true));
              }}
            />
          ))}
        </div>
      </div>
      {showAddEditModal && (
        <AddEditTaskModal
          onClose={() => dispatch(setShowAddEditModal(false))}
          onSave={handleSaveTask}
          initialData={taskToEdit || undefined}
          isEditMode={!!taskToEdit}
        />
      )}

      {showDeleteModal && (
        <DeleteModal
          onConfirm={handleConfirmDelete}
          onCancel={() => dispatch(setShowDeleteModal(false))}
        />
      )}
    </>
  );
};
