import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "./components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

export const Todo = () => {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  //   const [completed, setCompleted] = useState(false)
  const [completedTasks, setCompletedTasks] = useState([]);

  function clickHandler() {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setText("");
    console.log(tasks);
  }

  function editHandler(task) {
    setEditText(task.text);
    setEditId(task.id);
  }

  function updateHandler(id) {
    setTasks((prev) => {
      return prev.map((t) => {
        return t.id === id ? { ...t, text: editText } : t;
      });
    });
    setEditId(null);
    setEditText("");
  }

  function deleteHandler(id) {
    setTasks(
      tasks.filter((t) => {
        return t.id !== id;
      }),
    );
  }

  function completeHandler(task) {
    const updatedTask = {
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

      setCompletedTasks((prev) => [...prev, task]);
    } else {
      setCompletedTasks(
        completedTasks.filter((t) => {
          return task.id !== t.id;
        }),
      );

      setTasks((prev) => [...prev, task]);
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
                        checked={t.completed}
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

      <h3>
        Completed Tasks feature 2
      </h3>

      <Card>
        <div>
          {completedTasks.map((task) => {
            return (
              <div key={task.id}>
                <p> {task.text}</p>
                <Input
                  type="checkbox"
                  checked={task.completed}
                //   onChange={() => completeHandler(t)}
                />
                <label>Mark As InComplete</label>
              </div>
            );
          })}
        </div>
      </Card>
    </>
  );
};
