import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema({
    text:{
          type: String,
          required:true,
          trim:true,
    },
    completed: {
    type: Boolean, 
    default: false
},
    createdAt:{
        type:Date, 
        default: Date.now
},
},
{timestamps: true}
)

const Item = mongoose.models.Item || mongoose.model('Item', ItemSchema); 
export default Item;