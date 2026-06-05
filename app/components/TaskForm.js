'use client'

import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { addTask } from '@/app/actions/TaskActions'

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-black
       text-amber-50 
       font-mono 
       px-2 
       py-2 
       rounded-md 
       cursor-pointer 
       font-bold 
       disabled:opacity-50 
       disabled:cursor-not-allowed"> {pending ? 'Adding...' : 'Add task'}
    </button>
  )
}

const initialState = { success: null, error: null }

export default function TaskForm() {
  const [state, formAction] = useActionState(addTask, initialState)

  return (
    <div className="px-5 py-3">
  
      <form action={formAction} className="flex items-center gap-2">
        <input
          type="text"
          name="text"        
          className="font-mono 
          border-2
           border-black
            px-4 
            py-2 
            rounded-md 
            flex-1"
          required/> <SubmitButton />
      </form>

   
      {state?.error && (
        <p className="text-red-600 font-mono mt-2">{state.error}</p>
      )}
      {state?.success && (
        <p className="text-green-600 font-mono mt-2">Task added!</p>
      )}
    </div>
  )
}