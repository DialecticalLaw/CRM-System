import type { Task, TaskListResponse, TaskRequest } from "../types";
import { tasksBaseUrl } from "./constants";

async function request<T>(
  url: string,
  init: RequestInit = {},
): Promise<T | Error> {
  try {
    const response = await fetch(url, {
      ...init,
      headers: {
        ...(init.body ? { "Content-Type": "application/json" } : {}),
        ...init.headers,
      },
    });

    if (!response.ok) {
      const body = await response.json().catch(() => null);
      const fieldErrors = body?.errors
        ? Object.values(body.errors).join("; ")
        : null;
      return new Error(
        fieldErrors || body?.message || `Ошибка ${response.status}`,
      );
    }

    if (response.status === 204) return undefined as T;
    return (await response.json()) as T;
  } catch (error) {
    return error as Error;
  }
}

export function getTasks(): Promise<TaskListResponse | Error> {
  return request<TaskListResponse>(
    `${tasksBaseUrl}?limit=100&orderBy=createdAt&orderDir=desc`,
  );
}

export function createTask(body: TaskRequest): Promise<Task | Error> {
  return request<Task>(tasksBaseUrl, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function editTask(body: TaskRequest, id: number): Promise<Task | Error> {
  return request<Task>(`${tasksBaseUrl}/${id}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });
}

export function deleteTask(id: number): Promise<void | Error> {
  return request<void>(`${tasksBaseUrl}/${id}`, { method: "DELETE" });
}
