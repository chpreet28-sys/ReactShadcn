
import { create } from "zustand";
import type { TodoTask } from '../Schema'

type TodoStore = {
  tasks: TodoTask[];

  searchQuery: string;
  priorityFilter: string;
  sortBy: string;
  searchedTasks: TodoTask[];

  selectedIds: number[];

  setSearchQuery: (query: string) => void;
  setPriorityFilter: (priority: string) => void;
  setSortBy: (sort: string) => void;
  setSearchedTasks: (tasks: TodoTask[]) => void;

  addTask: (task: TodoTask) => void;
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;

  toggleSelection: (id: number) => void;
  selectAll: () => void;
  clearSelection: () => void;

  bulkComplete: () => void;
  bulkDelete: () => void;
};

export const TodoStore = create<TodoStore>((set) => ({
  tasks: JSON.parse(localStorage.getItem("tasks") || "[]"),

  searchQuery: "",
  priorityFilter: "all",
  sortBy: "none",

  selectedIds: [],
   searchedTasks: [],

  setSearchQuery: (query) =>
    set({ searchQuery: query }),

  setPriorityFilter: (priority) =>
    set({ priorityFilter: priority }),

  setSortBy: (sort) =>
    set({ sortBy: sort }),

  setSearchedTasks: (tasks) => 
    set({searchedTasks: tasks}),

  addTask: (task) =>
    set((state) => ({
      tasks: [...state.tasks, task],
    })),

  toggleTask: (id) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      ),
    })),

  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
      selectedIds: state.selectedIds.filter((item) => item !== id),
    })),

  toggleSelection: (id) =>
    set((state) => ({
      selectedIds: state.selectedIds.includes(id)
        ? state.selectedIds.filter((item) => item !== id)
        : [...state.selectedIds, id],
    })),

  selectAll: () =>
    set((state) => ({
      selectedIds: state.tasks.map((task) => task.id),
    })),

  clearSelection: () =>
    set({ selectedIds: [] }),

  bulkComplete: () =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        state.selectedIds.includes(task.id)
          ? { ...task, completed: true }
          : task
      ),
      selectedIds: [],
    })),

  bulkDelete: () =>
    set((state) => ({
      tasks: state.tasks.filter(
        (task) => !state.selectedIds.includes(task.id)
      ),
      selectedIds: [],
    })),
}));
