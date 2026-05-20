import express from "express"
import mongoose from "mongoose"
import cooperative from "../models/cooperative.js"

const cooperativeRoute = express.Router()

cooperativeRoute.get("/" , async(req,res)=>{
    try {
        const getCooperatives = await cooperative.find({})
        res.status(200).json(getCooperatives)
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

cooperativeRoute.post("/" , async(req,res)=>{
    const { cooperativeCode , cooperativeName , district , chairperson } = req.body
    try {
        const create = await cooperative.create({ cooperativeCode , cooperativeName , district , chairperson })
        res.status(200).json({mssg:"Cooperative created successfully"})
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

export default cooperativeRoute