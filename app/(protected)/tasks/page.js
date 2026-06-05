//isr 
import Link from "next/link";
import connectDB from "@/app/lib/mongodb";
import Item from "@/app/lib/models/tasks";
import TaskForm from "@/app/components/TaskForm";
import TaskItem from "@/app/components/TaskItem";

export const revalidate = 30;

export const metadata = {
  title: 'My tasks',
  description: 'A simple task manager built using Next.js and MongoDB'
}

async function  getTasks(){
  try{
    await connectDB(); 

    const tasks = await Item.find().sort({ createdAt: -1 }).lean()

    return tasks.map((t) => ({...t, _id : t._id.toString(),createdAt: t.createdAt.toISOString()}))
  } catch(error){
    console.log('getTasks error:', error)
    return[]
  }
}

export default async function TasksPage() {
  const tasks = await getTasks();

  return (
    <>
      <div className="bg-black
       text-amber-50 
       px-6 
       py-4 
       flex 
       justify-between 
       items-center">
  <h2 className="text-4xl font-mono font-bold">
    TO-DO List
  </h2>

  <Link
    href="/about"
    className="font-mono 
    border
     border-amber-50 
     px-3 
     py-1 
     rounded-md
    hover:bg-amber-50
    hover:text-black transition"
  >
    About
  </Link>
</div>
 
      <TaskForm />
 
      <div className="p-8 
      bg-slate-200 
      min-h-screen">
        {tasks.length === 0 && (
          <h4 className="font-mono
           text-black 
           text-center 
           text-xl">No tasks yet</h4>
        )}
        {tasks.length > 0 && (
          <ul>
            {tasks.map((task) => (<TaskItem key={task._id} task={task} /> ))}
          </ul>
        )}
      </div>
    </>
  )
}