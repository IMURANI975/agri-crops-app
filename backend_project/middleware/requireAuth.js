import users from "../models/users.js"
import jwt from "jsonwebtoken"

const requireAuth = async(req,res,next)=>{
      const {authorization} = req.headers

      if(!authorization){
        return res.status(401).json({error: "Athorization key is required"})
      }
      const token = authorization.split(" ")[1]
      try {
        const {id} =  jwt.verify(token , process.env.SECRET_KEY)
        req.user = await Users.findOne({_id:id}).select("id")
        next()
      } catch (error) {
        res.status(401).json({error:"Invalid token"})
      }
}
export default requireAuth