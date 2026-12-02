import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import {Button} from '@/components/ui/button'
import { Counter } from './CounterPrac'
import { Todo } from './Todo'
import './App.css'

function App() {

  return (
    <>
      {/* <h1 class="text-3xl font-bold underline">
    Hello world!
  </h1>
  <Button>click me</Button> */}
   {/* <Counter></Counter> */}
   <div className='flex justify-center items-center min-h-screen flex-col gap-20'>
    <h1 className='font-bold text-5xl mt-20'>Task Manager</h1>
    <Todo></Todo>
   </div>
    </>
  )
}

export default App
