import connectDB from "./db/connectDB.js";
import app from "./app.js";
const startServer= async()=>{
    try{
        await connectDB();
        app.listen(process.env.PORT||8000,()=>{
             console.log(`Server is running on port ${process.env.PORT || 8000}`);
        });
    }
    catch(error){
        console.log("Server startup failed:", error)
             process.exit(1);
    }
};
startServer();