const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log("MongoDB Connected");
    })
    .catch((error)=>{
        console.log("mongoDB connection error",error);
        
    })
        
}



module.exports = connectDB;
