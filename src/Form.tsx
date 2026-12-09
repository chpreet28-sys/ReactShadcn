import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { todoSchema, type todoFormValues } from "./Schema";
import { Input } from "./components/ui/input";
import { Calendar } from "./components/ui/calendar";
import { Button } from "./components/ui/button";
import { Field, FieldLabel, FieldSet } from "./components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./components/ui/card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import type { TodoTask } from "./Schema";
import { Display } from "./Display";
import { NavList } from "./NavList";
// type FormProps = {
//   allTasks: TodoTask[];
//   setAllTasks: Dispatch<SetStateAction<TodoTask[]>>;
// };

import { Navbar } from "./Navbar";
export const Form = () => {
  const form = useForm<todoFormValues>({
    resolver: zodResolver(todoSchema),

    defaultValues: {
      title: "",
      dueDate: "",
      priority: "medium",
      tags: [],
    },
  });   
  const [allTasks, setAllTasks] = useState<TodoTask[]>(() => {
    const prevData = localStorage.getItem("tasks")
    return prevData ? JSON.parse(prevData) as TodoTask[] : []
  });
  //   const [date, setDate] = useState<Date | undefined>(new Date());
  const [tagsInput, setTagsInput] = useState("");
  const [completedTasks, setCompletedTasks] = useState<TodoTask[]>(() => {
    const prevData = localStorage.getItem("completedTasks")
    return prevData ? JSON.parse(prevData) as TodoTask[] : []
  });
  const [activeTab,setActiveTab] = useState<string>('all')

  const pendingTasks: TodoTask[] = allTasks
  const allTaskss: TodoTask[] = [...allTasks, ...completedTasks]
  const displayedTasks: TodoTask[] = activeTab === 'all' ? allTaskss : activeTab === 'completed' ? completedTasks : pendingTasks

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(allTasks));
    localStorage.setItem("completedTasks", JSON.stringify(completedTasks))
  },[allTasks, completedTasks])

  const onSubmit = (data: todoFormValues) => {
    const newTodo: TodoTask = {
      ...data,
      id: Date.now(),
      completed: false,
    };
    console.log(data);
    setAllTasks((prev) => [...prev, newTodo]);
    form.reset();
  };

  function onUpdate(id: number, title: string) {
    setAllTasks(allTasks.map((t) => (id === t.id ? { ...t, title: title } : t)));
  }

  function onDelete(task: TodoTask) {
    setAllTasks(allTasks.filter((t) => t.id !== task.id));
  }

  function onComplete(task: TodoTask) {
    const updatedTask: TodoTask = {
      ...task,
      completed: !task.completed,
    };
    const isDone = updatedTask.completed;

    if (isDone) {
      setAllTasks(
        allTasks.filter((t) => {
          return task.id !== t.id;
        }),
      );

      setCompletedTasks((prev) => [...prev, updatedTask]);
    } else {
      setCompletedTasks(
        completedTasks.filter((t) => {
          return task.id !== t.id;
        }),
      );

      setAllTasks((prev) => [...prev, updatedTask]);
    }
  }

  const items = [
    { label: "Low", value: "low" },
    { label: "Medium", value: "medium" },
    { label: "High", value: "high" },
  ];

  return (
    <>
      <Card className="w-full p-15 max-w-xl gap-6 bg-gradient-to-br from-card via-card to-muted/60 shadow-xl ring-border/60 [--card-spacing:--spacing(6)]">
        <CardHeader className="gap-1.5 border-b pb-5">
          <CardTitle className="text-2xl font-semibold tracking-tight">
            Task Manager
          </CardTitle>
          <CardDescription>
            Fill in the details to add a new task.
          </CardDescription>
        </CardHeader>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldSet className="gap-5">
            <Field>
              <FieldLabel htmlFor="todotitle">Todo Title</FieldLabel>
              <Input
                id="todotitle"
                type="text"
                placeholder="Add Todo"
                {...form.register("title")}
              />
              {form.formState.errors.title && (
                <p className="text-sm text-red-500">
                  {form.formState.errors.title.message}
                </p>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="choosepriority">Choose Priority</FieldLabel>
              <Controller
                name="priority"
                control={form.control}
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    items={items}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Choose priority" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectGroup>
                        {items.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                )}
              />

              {form.formState.errors.priority && (
                <p className="text-sm text-red-500">
                  {form.formState.errors.priority.message}
                </p>
              )}
            </Field>

            <Field>
              <FieldLabel>Due Date</FieldLabel>
              <Controller
                name="dueDate"
                control={form.control}
                render={({ field }) => (
                  <Popover>
                    <PopoverTrigger
                      render={
                        <Button
                          type="button"
                          variant="outline"
                          className="w-full justify-start text-left font-normal"
                        />
                      }
                    >
                      <CalendarIcon />
                      {field.value
                        ? format(new Date(field.value + "T00:00:00"), "PPP")
                        : "Pick a date"}
                    </PopoverTrigger>

                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={
                          field.value
                            ? new Date(field.value + "T00:00:00")
                            : undefined
                        }
                        onSelect={(selectedDate) =>
                          field.onChange(
                            selectedDate
                              ? format(selectedDate, "yyyy-MM-dd")
                              : "",
                          )
                        }
                      />
                    </PopoverContent>
                  </Popover>
                )}
              />

              {form.formState.errors.dueDate && (
                <p className="text-sm text-red-500">
                  {form.formState.errors.dueDate.message}
                </p>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="addtags">Add Tags</FieldLabel>
              <Input
                id="addtags"
                type="text"
                placeholder="Add comma separated tags"
                value={tagsInput}
                onChange={(e) => {
                  const value = e.target.value;
                  setTagsInput(value);

                  form.setValue(
                    "tags",
                    value
                      .split(",")
                      .map((tag) => tag.trim())
                      .filter(Boolean),
                    { shouldValidate: true, shouldDirty: true },
                  );
                }}
              />
            </Field>
          </FieldSet>

          <Button type="submit">Add Task</Button>
        </form>
      </Card>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <NavList displayedTasks={displayedTasks}/>
      {/* <Display allTasks={allTasks} completedTasks={completedTasks} onDelete={onDelete} onComplete={onComplete} onUpdate={onUpdate} /> */}
    </>
  );
};
