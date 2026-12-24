import mongoose from "mongoose";

const connectDb= async()=>{
    try{
        await mongoose.connect(process.env.Mongodb)
        console.log("Database connected")
    }catch(error){
        console.log(`DataBase error ${error}`);
        }
    }
export default connectDb;
