import React from 'react'
import { Link, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'


export const serverUrl = "Backdend url"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/auth" element={<Auth/>}/>
      <Route path="*" element={
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 px-6 text-center text-white">
          <h1 className="text-4xl font-bold">Page not found</h1>
          <p className="text-slate-300">The page you requested does not exist.</p>
          <Link className="rounded-lg bg-emerald-400 px-5 py-3 font-semibold text-slate-950" to="/">Back to home</Link>
        </main>
      }/>
    </Routes>
  )
}

export default App
