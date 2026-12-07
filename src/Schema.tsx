import {z} from 'zod'

export const todoSchema = z.object({
    title:
    z.string()
    .min(1, "min length of title should be one")
    .max(20, "max length of title can be twenty"),

    dueDate:
    z.string(),

    priority:
    z.enum(["low","medium","high"]),

    tags:
    z.array(z.string())
})

export type todoFormValues = z.infer<typeof todoSchema>


export type TodoTask = todoFormValues & {
    id: number,
    completed: boolean
}