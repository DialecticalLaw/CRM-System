import { useState } from "react";
import { TaskCard } from "../TaskCard/TaskCard";
import styles from "./KanbanColumn.module.scss";
import { editTask } from "../../api/tasks";
import type { Task, TaskStatus } from "../../types";

export function KanbanColumn({
  statusData,
  taskCount,
  filteredTasks,
  draggedTask,
  setDraggedTask,
  onOpenTask,
  onDeleteTask,
  refreshTasks,
}: {
  statusData: { label: string; value: TaskStatus };
  taskCount?: number;
  filteredTasks?: Task[];
  draggedTask: Task | null;
  setDraggedTask: React.Dispatch<React.SetStateAction<Task | null>>;
  onOpenTask: (taskId: number) => void;
  onDeleteTask: (taskId: number) => void;
  refreshTasks: () => Promise<void>;
}) {
  const [isOver, setIsOver] = useState(false);

  function handleDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
  }

  function handleDragEnter() {
    setIsOver(true);
  }

  function handleDragLeave(e: React.DragEvent<HTMLDivElement>) {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) setIsOver(false);
  }

  async function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsOver(false);

    const task = draggedTask;
    setDraggedTask(null);
    if (!task || task.status === statusData.value) return;

    const editResult = await editTask(
      {
        title: task.title,
        description: task.description,
        deadline: task.deadline || null,
        executorId: task.executor.id,
        status: statusData.value,
      },
      task.id,
    );
    if (editResult instanceof Error) {
      alert(editResult.message);
      return;
    }

    await refreshTasks();
  }

  return (
    <div
      className={`${styles.column} ${isOver ? styles.over : ""}`}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <p className={styles.columnTitle}>
        {statusData.label}&nbsp;&#40;{taskCount ?? "?"}&#41;
      </p>
      {filteredTasks?.map((task) => (
        <TaskCard
          key={task.id}
          data={task}
          setDraggedTask={setDraggedTask}
          onOpen={onOpenTask}
          onDelete={onDeleteTask}
        />
      ))}
    </div>
  );
}
