import type { Task, TaskRequest } from "../types";
import { tasksBaseUrl } from "./constants";

export async function editTask(
  body: TaskRequest,
  id: number,
): Promise<Task | Error> {
  try {
    const editedTask: Response = await fetch(`${tasksBaseUrl}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return await editedTask.json();
  } catch (error) {
    return error as Error;
  }
}
