import { Routes , Route } from "react-router-dom"
import Nav from "./components/nav.jsx"

import LoginForm from "./pages/LoginForm.jsx"
import Home from "./pages/Home.jsx"
import Cooperative from "./pages/Cooperative.jsx"
import Delivery from "./pages/Delivery.jsx"
import UpdateDelivery from "./pages/update/update.jsx"
import Report from "./pages/reports.jsx"

const App = ()=>{

  return(
     <Routes>
       <Route path="/" element={<LoginForm />} />
       <Route path="/home" element={<Home />}/>
       <Route path="/cooperative" element={<Cooperative />}/>
       <Route path="/delivery" element={<Delivery />}/>
    
       <Route path="/updateDeliver/:id" element={<UpdateDelivery />}/>
       <Route path="/report" element={<Report />}/>
     </Routes>
  )
}
export default App