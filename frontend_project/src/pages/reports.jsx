import axios from "axios"
import Nav from "../components/nav.jsx"
import Footer from "../components/footer.jsx"
import { useEffect, useState } from "react"

const Report = () => {
    const [reports, setReports] = useState([])
    const [mssg, setMssg] = useState("")
    const [error, setError] = useState("")
  const fetchReports = async () => {
    try {
        const response = await axios.get("http://localhost:2500/api/ccsms/report/monthly")
        console.log(response.data) 
        setReports(response.data)
    } catch (error) {
        console.log(error)
        setError("Failed to load monthly report.")
    }
}
  

    useEffect(() => {
        fetchReports()
    }, [])

    return (
        <main>
            <Nav />
            <header className="text-xl p-3">
                <h3>Monthly Report</h3>
            </header>
            <main className="main p-5 flex flex-row justify-center">
                <div>
                    {error && (
                        <div className="p-2 bg-red-300 w-100 text-sm mt-3 text-black text-center rounded-2xl">
                            {error}
                        </div>
                    )}
                    <table className="table">
                        <thead className="bg-green-200 p-2">
                            <tr>
                                <th className="p-2">Month</th>
                                <th className="p-2">Cooperative</th>
                                <th className="p-2">Total Deliveries</th>
                                <th className="p-2">Total Weight (kg)</th>
                                <th className="p-2">Total Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reports.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="p-2 text-center text-gray-500">
                                        No report data available.
                                    </td>
                                </tr>
                            ) : (
                                reports.map((report, index) => (
                                    <tr key={index}>
                                        <td className="p-1.5">{report.month}</td>
                                        <td className="p-1.5">{report.cooperativeCode}</td>
                                        <td className="p-1.5">{report.totalDeliveries}</td>
                                        <td className="p-1.5">{report.totalWeightKg}</td>
                                        <td className="p-1.5">{report.totalAmount}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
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

export default Report