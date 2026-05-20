import express from "express"
import delivery from "../models/delivery.js"

const reportRoutes = express.Router()

reportRoutes.get("/monthly", async (req, res) => {
  try {
    const now = new Date()
    const month = Number(req.query.month) || now.getMonth() + 1
    const year = Number(req.query.year) || now.getFullYear()

    const startDate = new Date(year, month - 1, 1)
    const endDate = new Date(year, month, 1)

    console.log("Querying from:", startDate, "to:", endDate) // debug

    const report = await delivery.aggregate([
      {
        $match: {
          createdAt: {          // ✅ changed from deliveryDate → createdAt
            $gte: startDate,
            $lt: endDate,
          },
        },
      },
      {
        $lookup: {
          from: "farmers",
          localField: "farmerID",
          foreignField: "_id",
          as: "farmer",
        },
      },
      {
        $unwind: {
          path: "$farmer",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $group: {
          _id: {
            month: { $month: "$createdAt" },  // ✅ changed from deliveryDate
            year: { $year: "$createdAt" },     // ✅ changed from deliveryDate
            cooperativeCode: "$cooperativeCode", // ✅ from delivery doc directly
          },
          totalDeliveries: { $sum: 1 },
          totalWeightKg: { $sum: "$weightKg" },
          totalAmount: { $sum: "$totalAmount" },
        },
      },
      {
        $project: {
          _id: 0,
          month: "$_id.month",
          year: "$_id.year",
          cooperativeCode: "$_id.cooperativeCode",
          totalDeliveries: 1,
          totalWeightKg: 1,
          totalAmount: 1,
        },
      },
      {
        $sort: { year: 1, month: 1 },
      },
    ])

    console.log("Report result:", report) // debug

    res.status(200).json(report)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

export default reportRoutes