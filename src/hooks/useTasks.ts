import { useCallback, useEffect, useState } from "react";
import { getTasks } from "../api/tasks";
import type { TaskListResponse } from "../types";

async function fetchTasks(): Promise<TaskListResponse | null> {
  const data = await getTasks();
  if (data instanceof Error) {
    alert(data.message);
    return null;
  }
  return data;
}

export function useTasks() {
  const [tasks, setTasks] = useState<TaskListResponse | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadInitial() {
      const data = await fetchTasks();
      if (data && !ignore) setTasks(data);
    }

    loadInitial();
    return () => {
      ignore = true;
    };
  }, []);

  const load = useCallback(async () => {
    const data = await fetchTasks();
    if (data) setTasks(data);
  }, []);

  return { tasks, load };
}
