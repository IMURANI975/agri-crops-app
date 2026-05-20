import mongoose from "mongoose";
import farmer from "./farmer.js";
import cooperative from "./cooperative.js";

const Schema = mongoose.Schema

const deliverySchema = Schema({
    cropType:{
        type:String,
        required:true
    },
    weightKg:{
        type:Number,
        required:true
    },
    pricePerKg:{
        type:Number,
        required:true
    },
    totalAmount:{
        type:Number
    },
    deliveryDate:{
        type:Date
    },
    farmerID:{
        ref:"farmer",
        type:mongoose.ObjectId
    },
    cooperativeCode:{
        ref:"cooperative",
        type:String
    }
},{timestamps:true})

export default mongoose.model("delivery" , deliverySchema)