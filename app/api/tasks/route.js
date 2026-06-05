import connectDB from "@/app/lib/mongodb";
import Item from "@/app/lib/models/tasks";

//get: show all tasks
export async function GET(request) {
    try{
        await connectDB();

        const {searchParams} = new URL(request.url)

        const completed = searchParams.get('completed')
        
        const items = await Item.find().sort({createdAt: -1});

        return Response.json(
            {success:true, tasks:items},
            {status:200}
        );
    }catch(error){
        console.log('GET /api/tasks error:', error)
        return Response.json(
            {success: false, error: error.message},
            {status: 500}
        )
    }
}

//post: add new task
export async function POST(request) {
    try{
        await connectDB();
        const body = await request.json();

        const {text} = body;

        if(!text || text.trim() === ''){
            return Response.json(
                {success:false, error: 'Entering task is required'},
                {status: 400}
            )
        }

        const newItem = new Item({
            text:text.trim(),
            completed:false
        })

        await newItem.save();

         return Response.json(
            {success: true, task: newItem},
            {status: 201}
         )
    } catch(error){
        console.log('POST /api/tasks error:', error)
        return Response.json(
            {success: false, error: error.message},
            {status: 500}
         )
    }
}