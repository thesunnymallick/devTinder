const mongoose=require("mongoose");
const URL = process.env.MONGODB_URI
const connectDB=async()=>{
   await mongoose.connect(URL)
}
module.exports=connectDB