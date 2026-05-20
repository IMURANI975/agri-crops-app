import axios from "axios"
import Nav from "../components/nav.jsx"
import Footer from "../components/footer.jsx"
import { useEffect, useState } from "react"

const Cooperative = ()=>{
    const [cooperatives, setCooperatives] = useState([])
    const [cooperativeCode, setCooperativeCode] = useState("")
    const [cooperativeName, setCooperativeName] = useState("")
    const [district, setDistrict] = useState("")
    const [chairperson, setChairperson] = useState("")
    const [mssg, setMssg] = useState("")

    const fetchCooperatives = async()=>{
      try {
        const response = await axios.get("http://localhost:2500/api/ccsms/cooperative")
        setCooperatives(response.data)
        setMssg(response.data.mssg)
      } catch (error) {
        console.log(error)
      }
    }

    useEffect(()=>{
        fetchCooperatives()
    },[])

    const handleSubmit = async(e)=>{
        e.preventDefault();
        try {
            const data = {cooperativeCode, cooperativeName, district, chairperson}
            const response = await axios.post("http://localhost:2500/api/ccsms/cooperative", data)
            console.log(response.data)
            fetchCooperatives()
        } catch (error) {
            console.log(error)
        }
    }

    return(
      <main>
        <Nav />
        <header className="text-xl p-3">
          <h3>Cooperatives</h3>
        </header>
        <main className="main p-5 flex flex-wrap flex-row justify-center">
          <div>
            <table className="table">
              <thead className="bg-green-200 p-2">
                <tr>
                  <th className="p-2">cooperativeCode</th>
                  <th className="p-2">cooperativeName</th>
                  <th className="p-2">district</th>
                  <th className="p-2">chairperson</th>
                  <th className="p-2">createdAt</th>
                </tr>
              </thead>
              <tbody>
                {cooperatives.map((coop)=>(
                  <tr key={coop._id}>
                    <td className="p-1.5">{coop.cooperativeCode}</td>
                    <td className="p-1.5">{coop.cooperativeName}</td>
                    <td className="p-1.5">{coop.district}</td>
                    <td className="p-1.5">{coop.chairperson}</td>
                    <td className="p-1.5">{coop.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="CreateCard">
            <form onSubmit={handleSubmit}>
              <h3 className="text-lg">Register a Cooperative</h3>
              <div>
                <input 
                  className="input"
                  type="text"
                  placeholder="cooperativeCode"
                  value={cooperativeCode}
                  onChange={(e)=>setCooperativeCode(e.target.value)}
                />
              </div>
              <div>
                <input 
                  type="text"
                  className="input"
                  placeholder="cooperativeName"
                  value={cooperativeName}
                  onChange={(e)=>setCooperativeName(e.target.value)}
                />
              </div>
              <div>
                <input 
                  type="text"
                  className="input"
                  placeholder="district"
                  value={district}
                  onChange={(e)=>setDistrict(e.target.value)}
                />
              </div>
              <div>
                <input 
                  type="text"
                  className="input"
                  placeholder="chairperson"
                  value={chairperson}
                  onChange={(e)=>setChairperson(e.target.value)}
                />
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

export default Cooperative