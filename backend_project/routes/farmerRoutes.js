import express from "express"
import mongoose from "mongoose"
import farmer from "../models/farmer.js"

const farmerRoutes = express.Router()

farmerRoutes.get("/" , async(req,res)=>{
    try {
        const getFarmers = await farmer.find({})
        res.status(200).json(getFarmers)
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

farmerRoutes.post("/" , async(req,res)=>{
    const {firstName , lastName , telephone , village , cooperativeCode} = req.body
    try {
        const create = await farmer.create({ firstName , lastName , telephone , village , cooperativeCode })
        res.status(200).json({mssg:"Farmer created successfully"})
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

export default farmerRoutes