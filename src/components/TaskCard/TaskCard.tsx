import { useState } from "react";
import { Button } from "../ui/Button/Button";
import styles from "./TaskCard.module.scss";
import type { Task } from "../../types";

export function TaskCard({
  data,
  setDraggedTask,
  onOpen,
  onDelete,
}: {
  data: Task;
  setDraggedTask: React.Dispatch<React.SetStateAction<Task | null>>;
  onOpen: (taskId: number) => void;
  onDelete: (taskId: number) => void;
}) {
  const [isDragging, setIsDragging] = useState(false);

  function handleDragStart(e: React.DragEvent<HTMLDivElement>) {
    e.dataTransfer.setData("text/plain", String(data.id));
    e.dataTransfer.effectAllowed = "move";
    setDraggedTask(data);
    requestAnimationFrame(() => setIsDragging(true));
  }

  function handleDragEnd() {
    setIsDragging(false);
    setDraggedTask(null);
  }

  function handleOpen() {
    onOpen(data.id);
  }

  function handleDelete() {
    onDelete(data.id);
  }

  return (
    <div
      className={`${styles.card} ${isDragging ? styles.dragging : ""}`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <p className={styles.id}>CRM-{data.id}</p>
      <p className={styles.title}>{data.title}</p>
      <p className={styles.desc}>{data.description || "Без описания"}</p>

      <div className={styles.buttonsWrapper}>
        <Button variant="primary" onClick={handleOpen}>
          Открыть
        </Button>
        <Button variant="danger" onClick={handleDelete}>
          Удалить
        </Button>
      </div>
    </div>
  );
}
