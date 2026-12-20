import { utcToLocal } from "../../helpers/date";
import { Button } from "../ui/Button/Button";
import styles from "./TaskDetails.module.scss";
import { TASK_STATUSES } from "../../api/constants";
import type { Task } from "../../types";

export function TaskDetails({
  task,
  onClose,
  onEdit,
  onDelete,
}: {
  task: Task | null;
  onClose: () => void;
  onEdit: () => void;
  onDelete: (taskId: number) => void;
}) {
  const statusLabel =
    TASK_STATUSES.find((s) => s.value === task?.status)?.label ||
    "Нет информации";
  const deadline = utcToLocal(task?.deadline) || "Не задан";
  const createdAt = utcToLocal(task?.createdAt) || "Нет информации";
  const updatedAt = utcToLocal(task?.updatedAt) || "Нет информации";

  function handleDelete() {
    if (task) onDelete(task.id);
  }

  return (
    <div className={`${styles.wrapper} ${task ? styles.active : ""}`}>
      {task && (
        <>
          <button className={styles.closeBtn} onClick={onClose}>
            <img className={styles.closeIcon} src="/close.svg" alt="close" />
          </button>
          <p className={styles.minorText}>CRM-{task.id}</p>
          <h2 className={styles.title}>{task.title}</h2>

          <div className={styles.hr} />

          <div className={styles.infoWrapper}>
            <div className={styles.infoItem}>
              <p className={styles.label}>Статус</p>
              <p className={styles.info}>{statusLabel}</p>
            </div>
            <div className={styles.infoItem}>
              <p className={styles.label}>Дедлайн</p>
              <p className={styles.info}>{deadline}</p>
            </div>
            <div className={styles.infoItem}>
              <p className={styles.label}>Создана</p>
              <p className={styles.info}>{createdAt}</p>
            </div>
            <div className={styles.infoItem}>
              <p className={styles.label}>Обновлена</p>
              <p className={styles.info}>{updatedAt}</p>
            </div>
          </div>

          <div className={styles.hr} />

          <h2 className={styles.title}>Описание</h2>
          {task.description ? (
            <p className={styles.description}>{task.description}</p>
          ) : (
            <p className={styles.minorText}>Описание не добавлено</p>
          )}

          <div className={styles.buttonsWrapper}>
            <Button variant="primary" onClick={onEdit}>
              Редактировать
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Удалить
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
