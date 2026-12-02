import React, { useState } from 'react'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import { Card } from './components/ui/card'

export const Todo = () => {
    const [tasks,setTasks] = useState([])
    const [text,setText] = useState("")
    const [editId, setEditId] = useState(null)
    const [editText, setEditText] = useState("")

    function clickHandler(){
        const newTask = {
            id : Date.now(),
            text: text
        }
        setTasks((prev) => [...prev, newTask])
        setText("")
        console.log(tasks);
    }

    function editHandler(task){
        setEditText(task.text)
        setEditId(task.id)
    }

    function updateHandler(id){
        setTasks((prev) => {
            return prev.map((t) => {
                return t.id === id ? {...t, text: editText} : t
            })
        })
        setEditId(null)
        setEditText("")
    }

    function deleteHandler(id){
        setTasks(tasks.filter((t) => {
            return t.id !== id
        }))
    }

  return (
    <div className='flex justify-center items-center min-h-screen'>
    <Card className='w-full max-w-xl p-10'>
    <Input value={text} onChange={(e) => setText(e.target.value)} placeholder='Enter Task'/>
    <Button onClick = {clickHandler} >Add Task</Button>

    {
        tasks.map((t) => {
        return (
            <div key={t.id}>
                {
                    editId === t.id ? (
                        <>
                        <div className='flex gap-4'>
                            <Input value={editText} 
                        placeholder='Edit Your Task'
                        onChange = {(e) => setEditText(e.target.value)} />
                        <Button onClick = {() => updateHandler(t.id)}>
                            Save Task
                        </Button>
                        </div>
                        </>
                    ) : (
                        <>
                        <div className='flex justify-between'>
                            <span className='mx-2'>{t.text}</span>
                        <div>
                            <Button onClick = {() => editHandler(t)}>Edit Task</Button>
                        <Button className='ml-2' onClick = {() => deleteHandler(t.id)}>Delete Task</Button>
                        </div>
                        </div>
                        </>
                    )
                }
            </div>
        )
        })
    }
    </Card>
    </div>
  )
}