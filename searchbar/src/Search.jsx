import { useState } from "react"
import "./Search.css"

export default function Search() {

    const [find, setFind] = useState("")
    const name = ["Priyanshu","rajat","Puspendar"]

    const students = name.filter((item) => {
        return item.toLowerCase().includes(find.toLowerCase())
    })

    return (
        <div className="search">
            <input type="text" placeholder="Search..." value={find} onChange={(e) => setFind(e.target.value)} />
            <ul>
                {students.map((item,index) => {
                    return <li key={index}>{item}</li>
                })}
            </ul>
        </div>
    )
}