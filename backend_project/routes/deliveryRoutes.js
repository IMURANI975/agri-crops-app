import express from "express"
import mongoose from "mongoose"

import delivery from "../models/delivery.js"

const deliveryRoutes = express.Router()

deliveryRoutes.get("/" , async(req,res)=>{
    try {
        const getDeliveries = await delivery.find({})
        res.status(200).json(getDeliveries)
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

deliveryRoutes.post("/" , async(req,res)=>{
    const {cropType , weightKg , pricePerKg , totalAmount , farmerID , cooperativeCode} = req.body
    try {
        const create = await delivery.create({cropType , weightKg , pricePerKg , totalAmount , farmerID , cooperativeCode })
        res.status(200).json({mssg:"delivery registerd successfully"})
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

deliveryRoutes.delete("/:id" , async(req,res)=>{
    const {id} = req.params
    try {
        const deleteDelivery = await delivery.findOneAndDelete({_id:id})
        res.status(200).json({mssg:"Delivery deleted successfully"})
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

deliveryRoutes.get("/:id" , async(req,res)=>{
    const {id} = req.params
    try {
        const OneDelivery = await delivery.find({_id:id})
        res.status(200).json(OneDelivery)
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

deliveryRoutes.patch("/:id" , async(req,res)=>{

    const {id} = req.params
    
     try {
        const updateDelivery = await delivery.findOneAndUpdate({_id:id} , {...req.body})
        res.status(200).json(updateDelivery)
     } catch (error) {
        res.status(400).json({error:error.message})  
     }
})

export default deliveryRoutes