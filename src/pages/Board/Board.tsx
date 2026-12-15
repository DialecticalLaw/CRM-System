import { useEffect, useState } from "react";
import { TaskModal } from "../../components/TaskModal/TaskModal";
import { KanbanBoard } from "../../components/KanbanBoard/KanbanBoard";
import { Button } from "../../components/ui/Button/Button";
import styles from "./Board.module.scss";
import { DeleteTaskModal } from "../../components/DeleteTaskModal/DeleteTaskModal";
import { TaskDetails } from "../../components/TaskDetails/TaskDetails";
import type { TaskListResponse } from "../../types";
import { getTasks } from "../../api/tasks";

type ModalMode = "create" | "edit" | "delete";

async function fetchTasks(): Promise<TaskListResponse | null> {
  const data = await getTasks();
  if (data instanceof Error) {
    alert(data.message);
    return null;
  }
  return data;
}

export function Board() {
  const [tasks, setTasks] = useState<TaskListResponse | null>(null);
  const [activeTaskId, setActiveTaskId] = useState<number | null>(null);
  const [modalMode, setModalMode] = useState<ModalMode | null>(null);

  const activeTask =
    tasks?.data.find((task) => task.id === activeTaskId) ?? null;
  const taskToEdit = modalMode === "edit" ? activeTask : null;
  const isTaskModalOpen = modalMode === "create" || modalMode === "edit";
  const taskModalKey = taskToEdit ? `edit-${taskToEdit.id}` : "create";

  useEffect(() => {
    let ignore = false;
    fetchTasks().then((data) => {
      if (data && !ignore) setTasks(data);
    });
    return () => {
      ignore = true;
    };
  }, []);

  async function refreshTasks() {
    const data = await fetchTasks();
    if (data) setTasks(data);
  }

  function handleCreate() {
    setModalMode("create");
  }

  function handleEdit() {
    setModalMode("edit");
  }

  function handleOpenDetails(taskId: number) {
    setActiveTaskId(taskId);
  }

  function handleCloseDetails() {
    setActiveTaskId(null);
  }

  function handleDeleteRequest(taskId: number) {
    setActiveTaskId(taskId);
    setModalMode("delete");
  }

  function handleCloseModal() {
    setModalMode(null);
  }

  function handleTaskDeleted() {
    setModalMode(null);
    setActiveTaskId(null);
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.topWrapper}>
        <h2 className={styles.title}>Доска CRM</h2>
        <Button variant="primary" onClick={handleCreate}>
          + Создать
        </Button>
      </div>

      <div className={styles.hr} />
      <div className={styles.kanbanWrapper}>
        <KanbanBoard
          tasks={tasks}
          onOpenTask={handleOpenDetails}
          onDeleteTask={handleDeleteRequest}
          refreshTasks={refreshTasks}
        />
        <TaskDetails
          task={activeTask}
          onClose={handleCloseDetails}
          onEdit={handleEdit}
          onDelete={handleDeleteRequest}
        />
      </div>

      <TaskModal
        key={taskModalKey}
        isOpen={isTaskModalOpen}
        task={taskToEdit}
        onClose={handleCloseModal}
        refreshTasks={refreshTasks}
      />
      <DeleteTaskModal
        isOpen={modalMode === "delete"}
        taskId={activeTaskId}
        onClose={handleCloseModal}
        onDeleted={handleTaskDeleted}
        refreshTasks={refreshTasks}
      />
    </div>
  );
}
