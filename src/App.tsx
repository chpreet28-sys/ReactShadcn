import { Todo } from './Todo'
import './App.css'
import { Form } from './Form'

function App() {
  return (
    <div className='flex justify-center items-center min-h-screen flex-col gap-20'>
      <h1 className='font-bold text-5xl mt-20'>Task Manager</h1>
      <Todo />
      <Form/>
    </div>
  )
}

export default App
