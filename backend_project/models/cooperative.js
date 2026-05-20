import mongoose from "mongoose";

const Schema = mongoose.Schema

const cooperativeSchema = Schema({
    cooperativeCode:{
        type:String,
        required:true,
        unique:true
    },
    cooperativeName:{
        type:String,
        required:true
    },
    district:{
        type:String,
        required:true
    },
    chairperson:{
        type:String,
        required:true
    }
},{timestamps:true})

export default mongoose.model("cooperative" , cooperativeSchema)