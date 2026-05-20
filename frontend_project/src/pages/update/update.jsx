import { useEffect,useState } from "react"
import Nav from "../../components/nav.jsx"
import Footer from "../../components/footer.jsx"
import { useParams } from "react-router-dom"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const UpdateDelivery = ()=>{
   
    const [cropType, setCropType] = useState("")
    const [weightKg, setWeightKg] = useState("")
    const [pricePerKg, setPricePerKg] = useState("")
    const [totalAmount, setTotalAmount] = useState("")
    const [farmerID, setFarmerID] = useState("")
    const [cooperativeCode, setCooperativeCode] = useState("")
    const navigate = useNavigate()
    const {id} = useParams()
     
      useEffect(()=>{
    axios.get(`http://localhost:2500/api/ccsms/delivery/${id}`)
    .then((response)=>{
        const d = response.data[0]
        setCropType(d.cropType)
        setWeightKg(d.weightKg)        
        setPricePerKg(d.pricePerKg)
        setTotalAmount(d.totalAmount)
        setFarmerID(d.farmerID?.toString())   
        setCooperativeCode(d.cooperativeCode?.toString())
    }).catch((error)=>{
        console.log(error)
    })
},[id])

    useEffect(()=>{
        const calculated = weightKg && pricePerKg ? weightKg * pricePerKg : ""
        setTotalAmount(calculated)
    },[weightKg, pricePerKg])

     const handleSubmit = async(e)=>{
        e.preventDefault();

        try {
            const data = {cropType, weightKg, pricePerKg, totalAmount , farmerID, cooperativeCode}
            const response = await axios.patch(`http://localhost:2500/api/ccsms/delivery/${id}`,data)
            console.log(response.data)
            navigate("/delivery")
        } catch (error) {
            console.log(error)
        }
     }
    return(
      <main>
        <Nav />
          <div className="flex flex-row justify-center p-4 w-full">
            <div>
              <form onSubmit={handleSubmit} className="w-100">
                 <h3 className="mt-4 text-center">Update Delivery</h3>
                <div>
                    <input type="text"
                      className="input"
                      value={cropType}
                      onChange={(e)=>setCropType(e.target.value)}
                    />
                </div>
                 <div>
                    <input type="text"
                    className="input"
                    value={farmerID}
                    onChange={(e)=>setFarmerID(e.target.value)}

                    />
                </div>
                 <div>
                    <input type="text"
                    value={totalAmount}
                    className="input"
                      onChange={(e)=>setTotalAmount(e.target.value)}
                    
                    />
                </div>
                 <div>
                    <input type="text"
                    className="input"
                    value={cooperativeCode}
                      onChange={(e)=>setCooperativeCode(e.target.value)}

                    />
                </div>
                 <div>
                    <input type="text"
                    className="input"
                    value={pricePerKg}
                      onChange={(e)=>setPricePerKg(e.target.value)}


                    />
                </div>
                <button type="submit" className="btn bg-green-900">save</button>
             </form>
            </div>
             
          </div>
        <Footer />
      </main>
    )
}
export default UpdateDelivery