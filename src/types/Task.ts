export interface Task {
  id: number;
  name: string;
  duration_minutes: number;
  time_before_minutes: number;
  time_after_minutes: number;
  min_times_per_week: number;
  priority: number;
}
