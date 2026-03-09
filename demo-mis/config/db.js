const mongoose = require('mongoose');

const connectDB = async ()=>{
    try {
        if(await mongoose.connect('mongodb://localhost:27017/project')){
            console.log("DB connected")
        }else{
            console.log("db not connected ")
        }
    } catch (error) {
        console.log(error)
    }
}

connectDB()