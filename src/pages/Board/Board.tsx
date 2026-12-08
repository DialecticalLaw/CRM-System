import { useEffect, useState } from "react";
import { TaskModal } from "../../components/TaskModal/TaskModal";
import { KanbanBoard } from "../../components/KanbanBoard/KanbanBoard";
import { Button } from "../../components/ui/Button/Button";
import styles from "./Board.module.scss";
import { DeleteTaskModal } from "../../components/DeleteTaskModal/DeleteTaskModal";
import { TaskDetails } from "../../components/TaskDetails/TaskDetails";
import type { TaskDataForSubmit, Task, TaskListResponse } from "../../types";
import { getTasks } from "../../api/tasks";

export function Board() {
  const [isTaskModalActive, setIsTaskModalActive] = useState<boolean>(false);
  const [tasks, setTasks] = useState<TaskListResponse | null>(null);
  const [taskIdToDelete, setTaskIdToDelete] = useState<number | null>(null);
  const [taskToEdit, setTaskToEdit] = useState<TaskDataForSubmit | null>(null);
  const [taskDetails, setTaskDetails] = useState<Task | null>(null);

  useEffect(() => {
    (async function () {
      const data = await getTasks();
      if (data instanceof Error) {
        alert(data.message);
        return;
      }
      setTasks(data);
    })();
  }, []);

  return (
    <div className={styles.wrapper}>
      <div className={styles.topWrapper}>
        <h2 className={styles.title}>Доска CRM</h2>
        <Button variant="primary" onClick={() => setIsTaskModalActive(true)}>
          + Создать
        </Button>
      </div>

      <div className={styles.hr} />
      <div className={styles.kanbanWrapper}>
        <KanbanBoard
          setTaskDetails={setTaskDetails}
          setTasks={setTasks}
          setTaskIdToDelete={setTaskIdToDelete}
          tasks={tasks}
        />
        <TaskDetails
          setIsTaskModalActive={setIsTaskModalActive}
          setTaskToEdit={setTaskToEdit}
          details={taskDetails}
          setTaskDetails={setTaskDetails}
          setTaskIdToDelete={setTaskIdToDelete}
        />
      </div>

      <TaskModal
        key={taskToEdit ? `edit-${taskToEdit.id}` : "create"}
        taskData={taskToEdit}
        setTaskToEdit={setTaskToEdit}
        setTasks={setTasks}
        setTaskDetails={setTaskDetails}
        isTaskModalActive={isTaskModalActive}
        setIsTaskModalActive={setIsTaskModalActive}
      />
      <DeleteTaskModal
        setTasks={setTasks}
        setTaskIdToDelete={setTaskIdToDelete}
        setTaskDetails={setTaskDetails}
        taskIdToDelete={taskIdToDelete}
      />
    </div>
  );
}
