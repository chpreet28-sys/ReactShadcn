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
   <Todo></Todo>
    </>
  )
}

export default App
