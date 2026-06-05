//server actions

'use server'

import { revalidatePath } from "next/cache";
import connectDB from "../lib/mongodb";
import Item from "../lib/models/tasks";

export async function addTask(prevState, formData) {
    const text = formData.get('text')?.toString().trim()

    if(!text){
        return {
            success:false, 
            error: 'Task text is required'
        }
    }

    try{
        await connectDB();
         const newItem = new Item({text, completed: false})

         await newItem.save()

         revalidatePath('/tasks')
         return{
            success: true,
            task: JSON.parse(JSON.stringify(newItem))
         }
    }catch(error){
        console.log('addTask error:' ,error)
        return{
            success:false,
            error: error.message
        }
    }
}

   export async function toggleTask(taskId, currentCompleted) {
        try{
            await connectDB();

            const updated = await Item.findByIdAndUpdate(
                taskId,
                {completed: !currentCompleted},
                {new:true}
            )

            if(!updated){
             return{
            success: false,
            error: 'Task not found'
         }}

         revalidatePath('/tasks')
         return{
            success:true,
            task: JSON.parse(JSON.stringify(updated))
         }
        }catch(error){
            console.log('toggleTask error:' ,error)
        return{
            success:false,
            error: error.message
        }
        }
    }

    export async function deleteTask(taskId) {
         try{
            await connectDB();

            const deleted = await Item.findByIdAndDelete(taskId)
           
            if(!deleted){
             return{
            success: false,
            error: 'Task not found'
         }
            }

            revalidatePath('/tasks')
            return {success:true}
        }catch(error){
            console.log('deleteTask error:' ,error)
        return{
            success:false,
            error: error.message
        }
        }
    }
