import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <section className="max-w-2xl text-center">
        <p className="mb-4 font-semibold uppercase tracking-[0.25em] text-emerald-400">InterViewIQ.AI</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Practice interviews with confidence.</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-300">
          Prepare for your next opportunity with AI-powered mock interviews and useful feedback.
        </p>
        <Link to="/auth" className="mt-8 inline-flex rounded-xl bg-emerald-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-300">
          Get started
        </Link>
      </section>
    </main>
  )
}
