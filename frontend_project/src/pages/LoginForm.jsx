import { useContext } from "react"
import { useState , useEffect } from "react"
import { use } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"


const LoginForm = ()=>{

 const [email,setEmail] = useState("")
 const [password,setPassword] = useState("")
 const [error,setError] = useState(null)
 const [emptyFields , setemptyFields] = useState(null)

 const navigate = useNavigate()

 const handleSubmit = async(e)=>{
    e.preventDefault();
    try {
        const data = {email , password}
        const response = await axios.post("http://localhost:2500/api/ccsms/user/signin",data)
        console.log(response.data)
        navigate("/home")
    } catch (error) {
        console.log(error)
    }
 }
   return(
   <main className="p-4 w-full flex flex-row mt-16 justify-center">
  <div className="w-full max-w-lg">
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-lg rounded-2xl p-8"
    >
      <h3 className="text-3xl text-center font-bold mb-6">
        Sign In
      </h3>

      <div className="mb-4">
        <input
          placeholder="email"
          type="text"
          className="w-full border p-4 text-lg rounded-lg"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />
      </div>

      <div className="mb-4">
        <input
          placeholder="password"
          type="password"
          className="w-full border p-4 text-lg rounded-lg"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div>
        <button
          type="submit"
          className="hover:bg-green-700 bg-green-900 cursor-pointer text-white rounded-lg w-full text-xl p-4"
        >
          Login
        </button>
      </div>
    </form>
  </div>
</main>
   )
}
export default LoginForm