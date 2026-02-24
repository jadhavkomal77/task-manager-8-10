require("dotenv").config({path:"./../.env"})
const bcrypt = require("bcryptjs")
const mongoose = require("mongoose");
const User = require("../models/User");

 exports. seedAdmin = async () =>{
    try {
             await mongoose.connect(process.env.MONGO_URL)
             console.log("db connected");
             const result = await User.findeOne({role:"admin"})
     if (result) {
         console.log("admin alerady prasent");
         process.exit(1)
     }
     const hash = await bcrypt.hash("123",10)
     await User.create({
         name:"admin",
         email:"admin@gmail.com",
         password:hash,
         mobile:"7709171195",
         role:"admin",
     })
         console.log("admin send complete");
         process.exit(1)   
     } catch (error) {
             console.log("admin not  send complete");
        
    }
}

