'use client'
import { useTransition, useState } from 'react';
import { toggleTask, deleteTask } from '@/app/actions/TaskActions';
 
export default function TaskItem({ task }) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState('')
 
  const handleToggle = () => {
    setError('')
    startTransition(async () => {
      const result = await toggleTask(task._id, task.completed)
      if (!result.success) setError(result.error)
    })
  }
 
  const handleDelete = () => {
    setError('')
    startTransition(async () => {
      const result = await deleteTask(task._id)
      if (!result.success) setError(result.error)
    })
  }
 
  return (
    <li className="flex 
    items-center 
    justify-between 
    gap-3.5 
    mb-5 
    p-4
    bg-white 
    rounded-md">
      <div className={`font-mono font-medium flex-1 ${task.completed ? 'line-through text-gray-400' : 'text-black'}`}>
        <h5>{task.text}</h5>
        <p className="text-xs text-gray-400">
          {new Date(task.createdAt).toLocaleDateString('en-GB')}
        </p>
        {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
      </div>
 
      <button
        onClick={handleToggle}
        disabled={isPending}
        className="bg-green-600 
        text-amber-50 
        font-mono 
        px-2 
        py-1 
        rounded-md 
        cursor-pointer 
        font-bold 
        hover:bg-green-500 
        disabled:opacity-50"
      >
        {task.completed ? 'Undo' : 'Complete'}
      </button>
 
      <button
        onClick={handleDelete}
        disabled={isPending}
        className="bg-red-600
         text-amber-50 
         font-mono 
         px-2 
         py-1 
         rounded-md 
         cursor-pointer 
         font-bold
          hover:bg-red-500 
          disabled:opacity-50"
      >
        Delete
      </button>
    </li>
  )
}