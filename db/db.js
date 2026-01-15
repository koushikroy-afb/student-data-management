import mongoose from "mongoose";
const connectDB=async(DATABASEURL)=>{
    try{
        const dboption={
            dbName:'srm'
        }
 const response = await mongoose.connect(DATABASEURL, dboption)
 if(response){
    console.log("Database connected successfully")
 }
 else{
    console.log("Database connection failed")
 }
    } catch(error)
{
    console.log()
}

}
export default connectDB;