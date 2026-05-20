
import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import cors from "cors"
import cooperativeRoute from "./routes/cooperativeRoutes.js"
import farmerRoutes from "./routes/farmerRoutes.js"
import reportRoutes from "./routes/reportRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import delivery from "./models/delivery.js"
import deliveryRoutes from "./routes/deliveryRoutes.js"


dotenv.config()



const app = express()

app.use(cors({
    origin:["http://localhost:5173" , "http://localhost:5174"],
    methods:["POST" , "DELETE" , "POST" , "PATCH"]
}))

app.use(express.json())
app.use("/api/ccsms/cooperative",cooperativeRoute)
app.use("/api/ccsms/farmer",farmerRoutes)
app.use("/api/ccsms/delivery",deliveryRoutes)
app.use("/api/ccsms/report",reportRoutes)


app.use("/api/ccsms/user",userRoutes)
app.get("/" , (req,res)=>{
    res.json({mssg:"Hello my lovely API"})
})



mongoose.connect(process.env.MONGO_URI)
 .then(()=>{
    app.listen(process.env.PORT,()=>{
        console.log(`server is running on port ${process.env.PORT} && database is connected successfully`)
    })
 })