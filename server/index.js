// require("dotenv").config()
// const express = require("express")
// const mongoose = require("mongoose")
// const app = express()
// mongoose.connect(process.env.MONGO_URL)



// app.use("/",(req,res)=>{
//     res.status(200).json({message:"task manager api running..."})
// })
// mongoose.connection.once("open",()=>{
//     console.log("db connected")
//     app.use(process.env.PORT,()=>{
//         console.log("server running 🏃‍♀️");
//         console.log(`mode: ${process.env.NODE_ENV}`);
        
//     })
    
// })


// module.exports = app



require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")

const app = express()

// Middleware
app.use(express.json())

// Root Route
app.get("/", (req, res) => {
  res.status(200).json({ message: "Task Manager API Running ✅" })
})

// MongoDB Connection
mongoose.connect(process.env.MONGO_URL)
  .then(() => {
    console.log("DB Connected ✅")
  })
  .catch((err) => {
    console.log("DB Error ❌", err.message)
  })

// IMPORTANT: Do NOT use app.listen() for Vercel

module.exports = app