import axios from "axios"
import Nav from "../components/nav.jsx"
import Footer from "../components/footer.jsx"
import { useEffect, useState } from "react"
const Home = ()=>{
    const [farmers,setFarmers] = useState([])
    const [firstName,setFirstName] = useState("")
    const [lastName,setLastName] = useState("")
    const [village,setVillage] = useState("")
    const [cooperativeCode,setCooperativeCode] = useState("")
    const [telephone,setTelephone] = useState("")
    const [mssg , setMssg] = useState("")
   

    const fetchFarmers = async()=>{
      try {
        const response = await axios.get("http://localhost:2500/api/ccsms/farmer")
        setFarmers(response.data)
        setMssg(response.data.mssg)
      } catch (error) {
        console.log(error)
      }
    }
       useEffect(()=>{
        fetchFarmers()
    },[])

    const handleSubmit = async(e)=>{
        e.preventDefault();
        try {
            const data = {firstName , lastName , village , cooperativeCode , telephone}
            const response = await axios.post("http://localhost:2500/api/ccsms/farmer",data)
            console.log(response.data)
            fetchFarmers()
        } catch (error) {
            console.log(error)
        }
    }
   return(

   <main>
      <Nav />
        <header className="text-xl p-3">
                <h3>Farmers</h3>
             </header>
         <main className="main p-5 flex flex-row justify-center">
           
            <div>
              <table className="table">
                <thead  className="bg-green-200 p-2">
                    <tr>
                        <th className="p-2">firstName</th>
                        <th className="p-2">lastName</th>
                        <th className="p-2">telephone</th>
                        <th className="p-2">village</th>
                        <th className="p-2">membershipDate</th>
                        <th className="p-2">cooperativeCode</th>
                    </tr>
                </thead>
                <tbody>
                    {farmers.map((farm)=>(
                        <tr key={farm._id}>
                        <td className="p-1.5">{farm.firstName}</td>
                        <td className="p-1.5">{farm.lastName}</td>
                        <td className="p-1.5">{farm.telephone}</td>
                        <td className="p-1.5">{farm.village}</td>
                        <td className="p-1.5">{farm.createdAt}</td>
                        <td className="p-1.5">{farm.cooperativeCode}</td>
                    </tr>
                    ))}
                </tbody>
               </table>
            </div>
            <div className="CreateCard">

            <form onSubmit={handleSubmit}>
                <h3 className="text-lg">Rgister a Farmer</h3>
                <div>
                    <input 
                    className="input"
                    type="text"
                    placeholder="firstName"
                    value={firstName}
                    onChange={(e)=>setFirstName(e.target.value)}
                     />
                </div>
                <div>
                    <input type="text"
                     className="input"
                     placeholder="lastName"
                     value={lastName}
                    onChange={(e)=>setLastName(e.target.value)}

                     />
                </div>
                <div>
                    <input type="text"
                     className="input"
                     placeholder="telephone"
                     value={telephone}
                    onChange={(e)=>setTelephone(e.target.value)}


                     />
                </div>
                <div>
                    <input type="text"
                     className="input"
                     placeholder="village"
                     value={village}
                    onChange={(e)=>setVillage(e.target.value)}


                     />
                </div>
                <div>
                    <input type="text"
                     className="input"
                     placeholder="cooperativeCode"
                     value={cooperativeCode}
                    onChange={(e)=>setCooperativeCode(e.target.value)}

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
export default Home