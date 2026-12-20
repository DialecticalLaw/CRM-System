import { useMemo, useState } from "react";
import styles from "./KanbanBoard.module.scss";
import { KanbanColumn } from "../KanbanColumn/KanbanColumn";
import { TASK_STATUSES } from "../../api/constants";
import type { Task, TaskListResponse, TaskStatus } from "../../types";

function groupByStatus(tasks: Task[]): Map<TaskStatus, Task[]> {
  const groups = new Map<TaskStatus, Task[]>(
    TASK_STATUSES.map((status): [TaskStatus, Task[]] => [status.value, []]),
  );
  for (const task of tasks) {
    groups.get(task.status)?.push(task);
  }
  return groups;
}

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

  const taskList = tasks?.data;
  const tasksByStatus = useMemo(
    () => groupByStatus(taskList ?? []),
    [taskList],
  );

  return (
    <div className={styles.wrapper}>
      {TASK_STATUSES.map((statusData) => (
        <KanbanColumn
          key={statusData.value}
          taskCount={tasks?.meta.statusCounts[statusData.value]}
          statusData={statusData}
          filteredTasks={tasksByStatus.get(statusData.value)}
          draggedTask={draggedTask}
          setDraggedTask={setDraggedTask}
          onOpenTask={onOpenTask}
          onDeleteTask={onDeleteTask}
          refreshTasks={refreshTasks}
        />
      ))}
    </div>
  );
}
