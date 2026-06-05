//establish connection of mongodb here w nextjs

import mongoose from "mongoose";

const uri = process.env.DATABASE_URL;

if(!process.env.DATABASE_URL){
    throw new Error("DATABASE_URL not added in .env.local")
}

let cached = global.mongoose;

if(!cached){
    cached = global.mongoose = {conn: null, promise: null};
}

async function connectDB() {
    if(cached.conn){
        return cached.conn
    }

    if(!cached.promise){
        cached.promise = mongoose.connect(uri).then((mongoose) => {
            return mongoose;
        })
    }

    cached.conn = await cached.promise;
    return cached.conn
}

export default connectDB; 