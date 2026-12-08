import { Button } from "../ui/Button/Button";
import styles from "./DeleteTaskModal.module.scss";
import type { Task, TaskListResponse } from "../../types";
import { deleteTask, getTasks } from "../../api/tasks";

export function DeleteTaskModal({
  taskIdToDelete,
  setTaskIdToDelete,
  setTasks,
  setTaskDetails,
}: {
  taskIdToDelete: number | null;
  setTaskIdToDelete: React.Dispatch<React.SetStateAction<number | null>>;
  setTasks: React.Dispatch<React.SetStateAction<TaskListResponse | null>>;
  setTaskDetails: React.Dispatch<React.SetStateAction<Task | null>>;
}) {
  function handleCancel() {
    setTaskIdToDelete(null);
  }

  function handleOverlayClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) handleCancel();
  }

  async function handleDelete() {
    if (!taskIdToDelete) return;

    const deleteResult = await deleteTask(taskIdToDelete);
    if (deleteResult instanceof Error) {
      alert(deleteResult.message);
      return;
    }

    const updatedList = await getTasks();
    if (updatedList instanceof Error) {
      alert(updatedList.message);
      return;
    }

    setTasks(updatedList);
    setTaskIdToDelete(null);
    setTaskDetails(null);
  }

  return (
    <div
      onClick={handleOverlayClick}
      className={`${styles.blackout} ${taskIdToDelete ? styles.active : ""}`}
    >
      <div className={styles.modal}>
        <h2 className={styles.title}>
          Удалить задачу <span className={styles.id}>CRM-{taskIdToDelete}</span>
          ?
        </h2>
        <p>Это действие нельзя отменить</p>
        <div className={styles.buttonsWrapper}>
          <Button variant="secondary" onClick={handleCancel}>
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
