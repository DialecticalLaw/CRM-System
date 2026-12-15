import { Button } from "../ui/Button/Button";
import styles from "./DeleteTaskModal.module.scss";
import { deleteTask } from "../../api/tasks";

export function DeleteTaskModal({
  isOpen,
  taskId,
  onClose,
  onDeleted,
  refreshTasks,
}: {
  isOpen: boolean;
  taskId: number | null;
  onClose: () => void;
  onDeleted: () => void;
  refreshTasks: () => Promise<void>;
}) {
  function handleOverlayClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) onClose();
  }

  async function handleDelete() {
    if (!taskId) return;

    const deleteResult = await deleteTask(taskId);
    if (deleteResult instanceof Error) {
      alert(deleteResult.message);
      return;
    }

    onDeleted();
    await refreshTasks();
  }

  return (
    <div
      onClick={handleOverlayClick}
      className={`${styles.blackout} ${isOpen ? styles.active : ""}`}
    >
      <div className={styles.modal}>
        <h2 className={styles.title}>
          Удалить задачу <span className={styles.id}>CRM-{taskId}</span>?
        </h2>
        <p>Это действие нельзя отменить</p>
        <div className={styles.buttonsWrapper}>
          <Button variant="secondary" onClick={onClose}>
            Отмена
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Удалить
          </Button>
        </div>
      </div>
    </div>
  );
}
