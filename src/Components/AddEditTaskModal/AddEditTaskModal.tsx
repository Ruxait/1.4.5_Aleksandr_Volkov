import classNames from 'classnames';
import Close from '../../assets/icons/close.svg?react';
import { Button } from '../../ui/Button/Button';
import { Input } from '../../ui/Input/Input';
import { Modal } from '../../ui/Modal/Modal';
import { useEffect } from 'react';
import { Priority } from '../../serverData/types';
import { PRIORITY_LABELS } from '../../serverData/taskList';
import { TaskPayload } from '../../Modules/TodoList/TodoList';
import styles from './style.module.scss';
import { useTypedDispatch, useTypedSelector } from '../../hooks/redux';
import { modalSlice } from '../../store/reducers/ModalSlice';
 
type AddEditTaskModalProps = {
  onClose: () => void;
  onSave: ({ title, priority }: TaskPayload) => void;
  initialData?: { title: string; priority: Priority };
  isEditMode?: boolean;
};

export const AddEditTaskModal = ({
  onClose,
  onSave,
  initialData,
  isEditMode = false,
}: AddEditTaskModalProps) => {
  const {title, priority} = useTypedSelector(state => state.modalReducer)
  const {setTitle, setPriority, resetModal} = modalSlice.actions
  const dispatch = useTypedDispatch()
  
  useEffect(() => {
    if (initialData) {
      dispatch(setTitle(initialData.title));
      dispatch(setPriority(initialData.priority));
    } else {
      dispatch(resetModal())
    }
  }, [initialData, dispatch]);

  const handleAdd = () => {
    if (!title.trim()) return;
    onSave({ title, priority });
    dispatch(resetModal())
  };

  return (
    <Modal>
      <form>
        <div className={styles['add-edit-modal']}>
          <div className={styles['flx-between']}>
            <span className={styles['modal-title']}>
              {isEditMode ? 'Редактировать задачу' : 'Добавить задачу'}
            </span>
            <Close className={styles.cp} onClick={onClose} />
          </div>
          <Input
            label="Задача"
            placeholder="Введите текст.."
            name="title"
            value={title}
            onChange={(e) => dispatch(setTitle(e.target.value))}
          />
          <div className={styles['modal-priority']}>
            <span>Приортитет</span>
            <ul className={styles['priority-buttons']}>
              {Object.values(Priority).map((p) => (
                <li
                  key={p}
                  className={classNames(styles[p], {
                    [styles.selected]: priority === p,
                  })}
                  onClick={() => dispatch(setPriority(p))}
                >
                  {PRIORITY_LABELS[p]}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles['flx-right'] + ' ' + styles['mt-50']}>
            <Button
              title={isEditMode ? 'Редактировать' : 'Добавить'}
              onClick={handleAdd}
            />
          </div>
        </div>
      </form>
    </Modal>
  );
};
