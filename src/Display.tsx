import { useState } from "react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Card } from "./components/ui/card";
import type { TodoTask } from "./Schema";

type DisplayProps = {
  allTasks: TodoTask[];
  completedTasks: TodoTask[];
  onDelete: (task: TodoTask) => void;
  onComplete: (task: TodoTask) => void;
  onUpdate: (id: number, title: string) => void;
};

export const Display = ({
  allTasks,
  completedTasks,
  onDelete,
  onComplete,
  onUpdate,
}: DisplayProps) => {
  const [editId, setEditId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  function editHandler(task: TodoTask) {
    setEditText(task.title);
    setEditId(task.id);
  }

  function updateHandler(task: TodoTask) {
    onUpdate(task.id, editText);
    setEditId(null);
    setEditText("");
  }

  return (
    <>
      <h3 className="font-semibold text-xl mb-3">
        Pending Tasks
      </h3>

      <Card className="w-full max-w-xl p-10 gap-4">
        {allTasks.length === 0 && (
          <p className="text-muted-foreground">No pending tasks.</p>
        )}

        {allTasks.map((task) => (
          <div key={task.id} className="border-b pb-4 space-y-3">
            {editId === task.id ? (
              <div className="flex gap-4">
                <Input
                  value={editText}
                  placeholder="Edit your task"
                  onChange={(e) => setEditText(e.target.value)}
                />

                <Button onClick={() => updateHandler(task)}>
                  Save Task
                </Button>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center gap-3">
                  <span className="font-medium">{task.title}</span>

                  <div className="flex gap-2">
                    <Button onClick={() => editHandler(task)}>
                      Edit
                    </Button>

                    <Button
                      variant="destructive"
                      onClick={() => onDelete(task)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>

                <div className="text-sm text-muted-foreground space-y-1">
                  <p>Priority: {task.priority}</p>
                  <p>Due Date: {task.dueDate}</p>
                  <p>Tags: {task.tags.join(", ")}</p>
                </div>

                <div className="flex items-center gap-2">
                  <Input
                    type="checkbox"
                    checked={false}
                    onChange={() => onComplete(task)}
                    className="w-4 h-4"
                  />
                  <label>Mark As Complete</label>
                </div>
              </>
            )}
          </div>
        ))}
      </Card>

      {/* Completed Tasks */}
      <h3 className="font-semibold text-xl mt-6 mb-3">
        Completed Tasks
      </h3>

      <Card className="w-full max-w-xl p-10 gap-4">
        {completedTasks.length === 0 && (
          <p className="text-muted-foreground">No completed tasks.</p>
        )}

        {completedTasks.map((task) => (
          <div
            key={task.id}
            className="flex justify-between items-center border-b pb-3"
          >
            <div className="space-y-1">
              <span className="line-through text-muted-foreground">
                {task.title}
              </span>
              <p className="text-sm text-muted-foreground">
                Priority: {task.priority}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Input
                type="checkbox"
                checked={true}
                onChange={() => onComplete(task)}
                className="w-4 h-4"
              />
              <label>Mark As Incomplete</label>
            </div>
          </div>
        ))}
      </Card>
    </>
  );
};