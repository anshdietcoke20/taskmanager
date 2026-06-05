import Item from "@/app/lib/models/tasks";
import connectDB from "@/app/lib/mongodb";

//get: get one task 
export async function GET(request, {params}) {
   try{
    await connectDB();

    const { id } = await params;

    const item = await Item.findById(id);

    if(!item){
        return Response.json(
                { success: false, error: "Task not found" },
                { status: 404 }
            );
    }

    return Response.json(
            {success: true, task:item},
            {status: 200}
    )

   } catch(error){
   console.log('GET /api/tasks error:', error)
        return Response.json(
            {success: false, error: error.message},
            {status: 500}
        )
   }
}

//del: del task 
export async function DELETE(request, {params}) {
  try{  
    await connectDB();

    const { id } = await params;

  const deletedTask =  await Item.findByIdAndDelete(id);

     if (!deletedTask) {
            return Response.json(
                { success: false, error: "Task not found" },
                { status: 404 }
            )
        }

    return Response.json(
            {success: true, message: 'Task deleted', task: deletedTask },
            {status: 200}
    )
} catch(error){
console.log('DELETE /api/tasks error:', error)
        return Response.json(
            {success: false, error: error.message},
            {status: 500}
  )
}
}

//patch: complete task
export async function PATCH(request, {params}) {
     try{
    await connectDB();
    const { id } = await params;
    const body = await request.json();

    const item = await Item.findById(id);

    if(!item){
        return Response.json(
                { success: false, error: "Task not found" },
                { status: 404 }
            );
    }

 const updates = {}
 if(body.completed !== undefined){
    updates.completed = body.completed
 } else{
    updates.completed !=item.completed
 }

 if(body.text !==undefined){
    updates.text = body.text.trim()
 }

    const updatedItem = await Item.findByIdAndUpdate(id, {completed}, {new: true});

    return Response.json(
            {success: true, message: completed ? 'Task marked as completed' : 'Task marked as incomplete', task: updatedItem },
            {status: 200}
    )

   } catch(error){
   console.log('PATCH /api/tasks error:', error)
        return Response.json(
            {success: false, error: error.message},
            {status: 500}
        )
   }
}

