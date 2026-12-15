import { useState } from "react";
import { TaskCard } from "../TaskCard/TaskCard";
import styles from "./KanbanColumn.module.scss";
import { editTask, getTasks } from "../../api/tasks";
import type { Task, TaskListResponse, TaskStatus } from "../../types";

export function KanbanColumn({
  statusData,
  setTaskIdToDelete,
  setTaskDetails,
  setTasks,
  tasks,
  filteredTasks,
  draggedTask,
  setDraggedTask,
}: {
  statusData: { label: string; value: TaskStatus };
  setTaskIdToDelete: React.Dispatch<React.SetStateAction<number | null>>;
  setTaskDetails: React.Dispatch<React.SetStateAction<Task | null>>;
  setTasks: React.Dispatch<React.SetStateAction<TaskListResponse | null>>;
  tasks: TaskListResponse | null;
  filteredTasks?: Task[];
  draggedTask: Task | null;
  setDraggedTask: React.Dispatch<React.SetStateAction<Task | null>>;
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

    const updatedList = await getTasks();
    if (updatedList instanceof Error) {
      alert(updatedList.message);
      return;
    }
    setTasks(updatedList);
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
        {statusData.label}&nbsp;&#40;
        {tasks ? tasks.meta.statusCounts[statusData.value] : "?"}
        &#41;
      </p>
      {filteredTasks?.map((task) => (
        <TaskCard
          key={task.id}
          data={task}
          setTaskDetails={setTaskDetails}
          setTaskIdToDelete={setTaskIdToDelete}
          setDraggedTask={setDraggedTask}
        />
      ))}
    </div>
  );
}
