import { Button } from '../../ui/Button/Button';
import { Modal } from '../../ui/Modal/Modal';
import styles from './style.module.scss';

type DeleteModalProps = {
  onConfirm: () => void;
  onCancel: () => void;
};

export const DeleteModal = ({ onConfirm, onCancel }: DeleteModalProps) => {
  return (
    <Modal>
      <div className={styles['delete-modal']}>
        <p>Точно удалить задачу?</p>
        <div className={styles['delete-modal__actions']}>
          <Button title="Удалить" onClick={onConfirm} />
          <Button title="Выйти" outline onClick={onCancel} />
        </div>
      </div>
    </Modal>
  );
};
