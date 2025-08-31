import { useState, useEffect, useMemo, useCallback } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { taskApi } from "../api/taskApi";

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = useCallback(async () => {
    try {
      const data = await taskApi.getAll();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const handleCreate = useCallback(
    async (formData) => {
      try {
        const newTask = await taskApi.create(formData);
        await loadTasks(); // reload tasks from API
        setEditingTask(null);
      } catch (err) {
        setError(err.message);
      }
    },
    [loadTasks] // depends on loadTasks
  );

  const handleUpdate = useCallback(
    async (formData) => {
      try {
        const updatedTask = await taskApi.update(editingTask.id, formData);
        setTasks((prevTasks) =>
          prevTasks.map((t) => (t.id === editingTask.id ? updatedTask : t))
        );
        setEditingTask(null);
      } catch (err) {
        setError(err.message);
      }
    },
    [editingTask] // depends on editingTask
  );

  const handleDelete = useCallback(
    async (taskId) => {
      try {
        await taskApi.delete(taskId);
        setTasks((prevTasks) => prevTasks.filter((t) => t.id !== taskId));
      } catch (err) {
        setError(err.message);
      }
    },
    [] // no external dependencies
  );

  const handleStatusChange = useCallback(
    async (taskId, newStatus) => {
      try {
        const updatedTask = await taskApi.update(taskId, { status: newStatus });
        setTasks((prevTasks) =>
          prevTasks.map((t) => (t.id === taskId ? updatedTask : t))
        );
      } catch (err) {
        setError("Failed to update status");
      }
    },
    [setTasks] // dependency (safe, since setTasks is stable)
  );

  const taskFormData = useMemo(() => {
    return (
      <div className="card p-3 mb-4">
        <h4>{editingTask ? "Edit Task" : "Create Task"}</h4>
        <TaskForm
          key={editingTask ? editingTask.id : "new"}
          initialData={editingTask}
          onSubmit={editingTask ? handleUpdate : handleCreate}
          onCancel={() => setEditingTask(null)}
        />
      </div>
    );
  }, [editingTask]);

  const taskList = useMemo(() => {
    return (
      <>
        <h4 className="mb-3">Tasks ({tasks.length})</h4>
        <TaskList
          tasks={tasks}
          onEdit={(task) => setEditingTask(task)}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      </>
    );
  }, [tasks]);

  return (
    <div className="container py-4">
      <h1 className="mb-4">Task Manager</h1>

      {error && <div className="alert alert-danger">{error}</div>}
      {taskFormData}
      {/* Task List */}
      {taskList}
    </div>
  );
}
