type TaskStatus = 'todo' | 'in-progress' | 'done'
type Task = { id: number; title: string; status: TaskStatus }

export function useTasks() {
  const { data, pending, error, refresh } = useAsyncData<Task[]>(
    'tasks',
    () => $fetch('/api/tasks'),
  )

  return { data, pending, error, refresh }
}
