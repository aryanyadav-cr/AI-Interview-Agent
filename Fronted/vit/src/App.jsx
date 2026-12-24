import './App.css'
import { useState } from 'react'
import 
function App() {
  const[user, setuser]=useState('')
  const[age, setage]=useState('')
  const[city, setcity]=useState('')

  
  return (
    <>
      <div>
        <input
          type="text"
          placeholder="User"
          aria-label="User"
          value={user}
          onChange={(event) => setuser(event.target.value)}
        />
        <input
          type="number"
          placeholder="Age"
          aria-label="Age"
          value={age}
          onChange={(event) => setage(event.target.value)}
        />
        <input
          type="text"
          placeholder="City"
          aria-label="City"
          value={city}
          onChange={(event) => setcity(event.target.value)}
        />
      </div>
    </>
  )
}


export default App
