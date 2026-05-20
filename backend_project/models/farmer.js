import mongoose, { mongo } from "mongoose";
import cooperative from "./cooperative.js";

const Schema = mongoose.Schema

const farmerSchema = Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true
    },
    telephone:{
        type:String,
        required:true
    },
    village:{
        type:String,
        required:true
    },
      cooperativeCode:{
        ref:"cooperative",
        type:mongoose.ObjectId
    }
},{timestamps:true})

export default mongoose.model("farmer" , farmerSchema)
