import { useState } from "react";
import styles from "./KanbanBoard.module.scss";
import { KanbanColumn } from "../KanbanColumn/KanbanColumn";
import { TASK_STATUSES } from "../../api/constants";
import type { Task, TaskListResponse } from "../../types";

export function KanbanBoard({
  tasks,
  onOpenTask,
  onDeleteTask,
  refreshTasks,
}: {
  tasks: TaskListResponse | null;
  onOpenTask: (taskId: number) => void;
  onDeleteTask: (taskId: number) => void;
  refreshTasks: () => Promise<void>;
}) {
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);

  return (
    <div className={styles.wrapper}>
      {TASK_STATUSES.map((statusData) => {
        const filteredTasks = tasks?.data.filter(
          (task) => task.status === statusData.value,
        );
        return (
          <KanbanColumn
            key={statusData.value}
            tasks={tasks}
            statusData={statusData}
            filteredTasks={filteredTasks}
            draggedTask={draggedTask}
            setDraggedTask={setDraggedTask}
            onOpenTask={onOpenTask}
            onDeleteTask={onDeleteTask}
            refreshTasks={refreshTasks}
          />
        );
      })}
    </div>
  );
}
