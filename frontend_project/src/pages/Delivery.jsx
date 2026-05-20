import axios from "axios"
import Nav from "../components/nav.jsx"
import Footer from "../components/footer.jsx"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const Delivery = ()=>{
    const [deliveries, setDeliveries] = useState([])
    const [farmers, setFarmers] = useState([])
    const [cooperatives, setCooperatives] = useState([])
    const [cropType, setCropType] = useState("")
    const [weightKg, setWeightKg] = useState("")
    const [pricePerKg, setPricePerKg] = useState("")
    const [totalAmount, setTotalAmount] = useState("")
    const [farmerID, setFarmerID] = useState("")
    const [cooperativeCode, setCooperativeCode] = useState("")
    const [mssg, setMssg] = useState("")

    const fetchDeliveries = async()=>{
      try {
        const response = await axios.get("http://localhost:2500/api/ccsms/delivery")
        setDeliveries(response.data)
        setMssg(response.data.mssg)
      } catch (error) {
        console.log(error)
      }
    }

    const fetchFarmers = async()=>{
      try {
        const response = await axios.get("http://localhost:2500/api/ccsms/farmer")
        setFarmers(response.data)
      } catch (error) {
        console.log(error)
      }
    }

    const fetchCooperatives = async()=>{
      try {
        const response = await axios.get("http://localhost:2500/api/ccsms/cooperative")
        setCooperatives(response.data)
      } catch (error) {
        console.log(error)
      }
    }

    useEffect(()=>{
        fetchDeliveries()
        fetchFarmers()
        fetchCooperatives()
    },[])

    useEffect(()=>{
        const calculated = weightKg && pricePerKg ? weightKg * pricePerKg : ""
        setTotalAmount(calculated)
    },[weightKg, pricePerKg])

    const handleSubmit = async(e)=>{
        e.preventDefault();
        try {
            const calculated = weightKg * pricePerKg
            const data = {cropType, weightKg, pricePerKg, totalAmount:calculated , farmerID, cooperativeCode}
            const response = await axios.post("http://localhost:2500/api/ccsms/delivery", data)
            console.log(response.data)
            fetchDeliveries()
        } catch (error) {
            console.log(error)
        }
    }

    const deleteDelivery = async(id)=>{
        try {
            const res = await axios.delete(`http://localhost:2500/api/ccsms/delivery/${id}`)
            fetchDeliveries()
            console.log(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    return(
      <main>
        <Nav />
        <header className="text-xl p-3">
          <h3>Deliveries</h3>
        </header>
        <main className="main p-5 flex flex-row justify-center">
          <div>
            <table className="table">
              <thead className="bg-green-200 p-2">
                <tr>
                  <th className="p-2">cropType</th>
                  <th className="p-2">weightKg</th>
                  <th className="p-2">pricePerKg</th>
                  <th className="p-2">totalAmount</th>
                  <th className="p-2">farmerID</th>
                  <th className="p-2">cooperativeCode</th>
                  <th className="p-2">createdAt</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {deliveries.map((delivery)=>(
                  <tr key={delivery._id}>
                    <td className="p-1.5">{delivery.cropType}</td>
                    <td className="p-1.5">{delivery.weightKg}</td>
                    <td className="p-1.5">{delivery.pricePerKg}</td>
                    <td className="p-1.5">{delivery.totalAmount}</td>
                    <td className="p-1.5">{delivery.farmerID?.toString()}</td>
                    <td className="p-1.5">{delivery.cooperativeCode?.toString()}</td>
                    <td className="p-1.5">{delivery.createdAt}</td>
                    <td className="p-1.5 flex flex-row justify-between">
                        <button onClick={()=>deleteDelivery(delivery._id)} className="table_btn bg-red-700 hover:bg-red-600">delete</button>
                        <Link to={`/updateDeliver/`+delivery._id} className="table_btn bg-green-800 ml-2 hover:bg-green-700">edit</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="CreateCard">
            <form onSubmit={handleSubmit}>
              <h3 className="text-lg">Register a Delivery</h3>
              <div>
                <input 
                  className="input"
                  type="text"
                  placeholder="cropType"
                  value={cropType}
                  onChange={(e)=>setCropType(e.target.value)}
                />
              </div>
              <div>
                <input 
                  type="text"
                  className="input"
                  placeholder="weightKg"
                  value={weightKg}
                  onChange={(e)=>setWeightKg(e.target.value)}
                />
              </div>
              <div>
                <input 
                  type="text"
                  className="input"
                  placeholder="pricePerKg"
                  value={pricePerKg}
                  onChange={(e)=>setPricePerKg(e.target.value)}
                />
              </div>
            
              <div>
                <select 
                  className="input"
                  value={farmerID}
                  onChange={(e)=>setFarmerID(e.target.value)}
                >
                  <option value="">Select a Farmer</option>
                  {farmers.map((farmer)=>(
                    <option key={farmer._id} value={farmer._id}>
                      {farmer.firstName} {farmer.lastName} - {farmer._id}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <select 
                  className="input"
                  value={cooperativeCode}
                  onChange={(e)=>setCooperativeCode(e.target.value)}
                >
                  <option value="">Select a Cooperative</option>
                  {cooperatives.map((coop)=>(
                    <option key={coop._id} value={coop.cooperativeCode}>
                      {coop.cooperativeName} - {coop.cooperativeCode}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn bg-green-900">register</button>
            </form>
            {mssg && (
              <div className="p-2 bg-green-300 w-100 text-sm mt-3 text-black text-center rounded-2xl">
                {mssg}
              </div>
            )}
          </div>
        </main>
        <Footer />
      </main>
    )
}

export default Delivery