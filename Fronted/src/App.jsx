import React, { useEffect } from 'react'
import { Link, Routes, Route } from 'react-router-dom'
import axios from 'axios'
import { useDispatch } from 'react-redux'

import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'
import { setUserData } from './redux/userSlice.js'

export const serverUrl = "http://localhost:8000"

function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    const getUser = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/user/current-user`,
          { withCredentials: true }
        )

        dispatch(setUserData(result.data))
      } catch (error) {
        console.log(error)
        dispatch(setUserData(null))
      }
    }

    getUser()
  }, [dispatch])

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="*" element={
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 px-6 text-center text-white">
          <h1 className="text-4xl font-bold">Page not found</h1>
          <p className="text-slate-300">The page you requested does not exist.</p>
          <Link className="rounded-lg bg-emerald-400 px-5 py-3 font-semibold text-slate-950" to="/">Back to home</Link>
        </main>
      } />
    </Routes>
  )
}

export default App