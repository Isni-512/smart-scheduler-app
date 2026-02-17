import { useState } from "react";
import type { Task } from "../types/Task";


function TaskForm() {
  const [formData, setFormData] = useState<Partial<Task>>({
    name: "",
    duration_minutes: undefined,
    time_before_minutes: undefined,
    time_after_minutes: undefined,
    min_times_per_week: undefined,
    priority: undefined,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "number"
          ? value === ""
            ? undefined
            : Number(value)
          : value,
    }));
  };


  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  if (
    !formData.name ||
    formData.duration_minutes === undefined ||
    formData.time_before_minutes === undefined ||
    formData.time_after_minutes === undefined ||
    formData.min_times_per_week === undefined ||
    formData.priority === undefined
  ) {
    alert("All fields are required");
    return;
  }

  const newTask: Task = {
    id: Date.now(),
    name: formData.name,
    duration_minutes: formData.duration_minutes,
    time_before_minutes: formData.time_before_minutes,
    time_after_minutes: formData.time_after_minutes,
    min_times_per_week: formData.min_times_per_week,
    priority: formData.priority,
  };

  console.log("New Task:", newTask);
};

  return (
    <form onSubmit={handleSubmit}>

      <h2>Create Task</h2>

      <input
        type="text"
        name="name"
        placeholder="Task name"
        value={formData.name || ""}
        onChange={handleChange}
      />

      <input
        type="number"
        name="duration_minutes"
        placeholder="Duration (minutes)"
        value={formData.duration_minutes ?? ""}
        onChange={handleChange}
      />

      <input
        type="number"
        name="time_before_minutes"
        placeholder="Time before (minutes)"
        value={formData.time_before_minutes ?? ""}
        onChange={handleChange}
      />

      <input
        type="number"
        name="time_after_minutes"
        placeholder="Time after (minutes)"
        value={formData.time_after_minutes ?? ""}
        onChange={handleChange}
      />

      <input
        type="number"
        name="min_times_per_week"
        placeholder="Min times per week"
        value={formData.min_times_per_week ?? ""}
        onChange={handleChange}
      />

      <input
        type="number"
        name="priority"
        placeholder="Priority"
        value={formData.priority ?? ""}
        onChange={handleChange}
      />

      <button type="submit">Create</button>
    </form>

  );
}

export default TaskForm;
