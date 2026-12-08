const healthcheck= (req,res)=>{
    res.status(200).json({
        success: true,
        message:"Local Service Booking API is running"
    });


    
}
export default healthcheck;