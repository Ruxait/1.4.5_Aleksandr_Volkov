import classNames from 'classnames';
import DeleteIcon from '../../assets/icons/delete.svg?react';
import EditIcon from '../../assets/icons/edit.svg?react';
import { CircularProgressBar } from '../CircularProgressBar/CircularProgressBar';
import {
  Task,
  PRIORITY_LABELS,
  STATUS_LABELS,
} from '../../serverData/taskList';
import styles from './style.module.scss';

type TaskCardProps = {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
};

export const TaskCard = ({
  task: { title, priority, status, progress },
  onEdit,
  onDelete,
}: TaskCardProps) => {
  return (
    <div className={styles['task-card']}>
      <div className={classNames(styles.flex, styles['w-100'])}>
        <span className={styles['task-title']}>Задача</span>
        <span className={styles.task}>{title}</span>
      </div>
      <div className={styles.flex}>
        <span className={styles['priority-title']}>Приоритет</span>
        <span
          className={classNames(
            styles.priority,
            styles[`priority--${priority}`]
          )}
        >
          {PRIORITY_LABELS[priority]}
        </span>
      </div>
      <div className={styles['task-status-wrapper']}>
        <button
          className={classNames(styles.status, styles[`status--${status}`])}
        >
          {STATUS_LABELS[status]}
        </button>
      </div>
      <div className={styles.progress}>
        <CircularProgressBar
          strokeWidth={2}
          sqSize={24}
          percentage={progress}
        />
      </div>
      <div className={styles.actions}>
        <EditIcon
          className={classNames(styles['mr-20'], styles.cp)}
          onClick={onEdit}
        />
        <DeleteIcon className={styles.cp} onClick={onDelete} />
      </div>
    </div>
  );
};
