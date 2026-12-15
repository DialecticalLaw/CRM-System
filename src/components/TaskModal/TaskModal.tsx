import { useState } from "react";

import { Textarea } from "../ui/inputs/Textarea/Textarea";
import styles from "./TaskModal.module.scss";
import { Select } from "../ui/inputs/Select/Select";
import { DateSelect } from "../ui/inputs/DateSelect/DateSelect";
import { localToUtc, utcToInputValue } from "../../helpers/date";
import { Button } from "../ui/Button/Button";
import { createTask, editTask } from "../../api/tasks";
import { ValidationError } from "../ui/ValidationError/ValidationError";
import { TASK_STATUSES } from "../../api/constants";
import type { Task, TaskDataForSubmit, TaskStatus } from "../../types";

const minTitleLength = 4;
const maxTitleLength = 64;

const DEFAULT_EXECUTOR_ID = 1;

const DEFAULT_DATA: TaskDataForSubmit = {
  title: "",
  description: "",
  deadline: null,
  status: "backlog",
};

const STATUSES: TaskStatus[] = TASK_STATUSES.map((status) => status.value);

function getInitialData(task: Task | null): TaskDataForSubmit {
  if (!task) return DEFAULT_DATA;
  return {
    title: task.title,
    description: task.description,
    deadline: utcToInputValue(task.deadline) || null,
    status: task.status,
  };
}

export function TaskModal({
  isOpen,
  task,
  onClose,
  refreshTasks,
}: {
  isOpen: boolean;
  task: Task | null;
  onClose: () => void;
  refreshTasks: () => Promise<void>;
}) {
  const [data, setData] = useState<TaskDataForSubmit>(() =>
    getInitialData(task),
  );
  const [currentErrorText, setCurrentErrorText] = useState<string | null>(null);

  function validate() {
    if (!data.title) {
      setCurrentErrorText("Поле обязательно для заполнения");
      return false;
    }
    if (
      data.title.length < minTitleLength ||
      data.title.length > maxTitleLength
    ) {
      setCurrentErrorText("Длина должна быть в пределах 4-64 символов");
      return false;
    }
    setCurrentErrorText(null);
    return true;
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  function handleClose() {
    setData(DEFAULT_DATA);
    setCurrentErrorText(null);
    onClose();
  }

  function handleOverlayClick(e: React.MouseEvent<HTMLFormElement>) {
    if (e.target === e.currentTarget) handleClose();
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    const body = {
      ...data,
      executorId: task?.executor.id ?? DEFAULT_EXECUTOR_ID,
      deadline: localToUtc(data.deadline),
    };

    const result = task
      ? await editTask(body, task.id)
      : await createTask(body);
    if (result instanceof Error) {
      alert(result.message);
      return;
    }

    handleClose();
    await refreshTasks();
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      onClick={handleOverlayClick}
      className={`${styles.blackout} ${isOpen ? styles.active : ""}`}
    >
      <div className={styles.modal}>
        <button type="button" className={styles.closeBtn} onClick={handleClose}>
          <img className={styles.closeIcon} src="/close.svg" alt="close" />
        </button>
        <h2 className={styles.title}>Новая задача</h2>

        <ValidationError text={currentErrorText || ""}>
          <Textarea
            name="title"
            rows={1}
            label="Название"
            required
            onChange={handleChange}
            value={data.title}
          />
        </ValidationError>

        <Textarea
          name="description"
          rows={5}
          label="Описание"
          placeholder="Опишите задачу..."
          onChange={handleChange}
          value={data.description}
        />

        <Select
          label="Статус"
          name="status"
          onChange={handleChange}
          value={data.status}
          options={STATUSES}
        />
        <DateSelect
          label="Дедлайн"
          name="deadline"
          onChange={handleChange}
          value={data.deadline || ""}
        />

        <div className={styles.buttonsWrapper}>
          <Button variant="secondary" onClick={handleClose}>
            Отмена
          </Button>
          <Button variant="primary" type="submit">
            Создать
          </Button>
        </div>
      </div>
    </form>
  );
}
