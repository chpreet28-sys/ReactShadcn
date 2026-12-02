import React, { useState } from 'react'
import { Button } from '@/components/ui/button'

export const Counter = () => {
    const [count,setCount] = useState(0)
  return (
    <div>
        <Button onClick = {()=> setCount(count+1)}>
            Increase
        </Button>

        <span>{count}</span>

        <Button onClick = {()=> setCount(count-1)}>
            Decrease
        </Button>
    </div>
  )
}
