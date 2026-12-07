import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { todoSchema, type todoFormValues } from "./Schema";
import { Input } from "./components/ui/input";
import { Calendar } from "./components/ui/calendar";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "./components/ui/field";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";
import { useState } from "react";
import { Card, CardHeader, CardTitle } from "./components/ui/card";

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

  const onSubmit = (data: todoFormValues) => {
    console.log(data);
  };

  const items = [
    { label: "Low", value: "low" },
    { label: "Medium", value: "medium" },
    { label: "High", value: "high" },
  ];

  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <Card>
      <CardHeader>
        <CardTitle> Task Manager</CardTitle>
      </CardHeader>
      <FieldSet>
        <Field>
          <FieldLabel htmlFor="todotitle">Todo Title</FieldLabel>
          <Input type="text" placeholder="Add Todo" />
        </Field>

        <Field>
          <FieldLabel htmlFor="choosepriority">Choose Priority</FieldLabel>
          <Select items={items}>
            <SelectTrigger>
              <SelectValue />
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
        </Field>

        <Field>
          <FieldLabel>Select Date</FieldLabel>
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-lg border"
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="addtags">Add Tags</FieldLabel>
          <Input type="text" placeholder="Add Tags" />
        </Field>
      </FieldSet>
    </Card>
  );
};
