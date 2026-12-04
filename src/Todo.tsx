import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "./components/ui/card";
import type { Task } from "./types";

export const Todo = () => {
  const [tasks, setTasks] = useState<Task[]>(()=>{
    const savedTasks = localStorage.getItem("tasks")
    return savedTasks ? JSON.parse(savedTasks) as Task[] : []
  })

  const [text, setText] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  //   const [completed, setCompleted] = useState(false)
  const [completedTasks, setCompletedTasks] = useState<Task[]>(()=>{
    const savedTasks = localStorage.getItem("completedTasks")
    return savedTasks ? JSON.parse(savedTasks) as Task[] : []
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
    localStorage.setItem("completedTasks", JSON.stringify(completedTasks))
  }, [tasks, completedTasks])

  function clickHandler() {
    const newTask: Task = {
      id: Date.now(),
      text: text,
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setText("");
    console.log(tasks);
  }

  function editHandler(task: Task) {
    setEditText(task.text);
    setEditId(task.id);
  }

  function updateHandler(id: number) {
    setTasks((prev) => {
      return prev.map((t) => {
        return t.id === id ? { ...t, text: editText } : t;
      });
    });
    setEditId(null);
    setEditText("");
  }

  function deleteHandler(id: number) {
    setTasks(
      tasks.filter((t) => {
        return t.id !== id;
      }),
    );
  }

  function completeHandler(task: Task) {
    const updatedTask: Task = {
      ...task,
      completed: !task.completed,
    };
    const isDone = updatedTask.completed;

    if (isDone) {
      setTasks(
        tasks.filter((t) => {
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

      setTasks((prev) => [...prev, updatedTask]);
    }
  }

  return (
    <>
      <Card className="w-full max-w-xl p-10">
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter Task"
        />
        <Button onClick={clickHandler}>Add Task</Button>

        {tasks.map((t) => {
          return (
            <div key={t.id}>
              {editId === t.id ? (
                <>
                  <div className="flex gap-4">
                    <Input
                      value={editText}
                      placeholder="Edit Your Task"
                      onChange={(e) => setEditText(e.target.value)}
                    />
                    <Button onClick={() => updateHandler(t.id)}>
                      Save Task
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex justify-between">
                    <span className="mx-2">{t.text}</span>
                    <div className="flex space-x-2 items-center">
                      <Button onClick={() => editHandler(t)}>Edit Task</Button>
                      <Button className="" onClick={() => deleteHandler(t.id)}>
                        Delete Task
                      </Button>
                      <Input
                        type="checkbox"
                        checked={false}
                        onChange={() => completeHandler(t)}
                      />
                      <label>Mark As Complete</label>
                    </div>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </Card>

      <h3 className="font-semibold text-xl">
        Completed Tasks feature 2
      </h3>

      <Card className="w-full max-w-xl p-10">
        <div>
          {completedTasks.map((task) => {
            return (
              <div key={task.id} className="flex justify-between items-center">
                <span className="mx-2">
                  {task.text}
                </span>
                <div className="flex space-x-2 items-center">
                  <Input
                    type="checkbox"
                    checked={true}
                    onChange={()=> completeHandler(task)}
                  />
                  <label>Mark As InComplete</label>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </>
  );
};
