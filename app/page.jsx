'use client'
import { useState } from 'react'

export default function Page() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [apiError, setApiError] = useState('')

  const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!emailRegex.test(form.email)) e.email = 'Enter a valid email'
    if (!form.phone.trim()) e.phone = 'Phone is required'
    if (!form.message.trim()) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setApiError('')
    setSuccess(false)
    if (!validate()) return

    setLoading(true)
    try {
      const res = await fetch('https://vernanbackend.ezlab.in/api/contact-us/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        const text = await res.text()
        setApiError(`API error: ${res.status} ${text}`)
      } else {
        await res.json()
        setSuccess(true)
        setForm({ name: '', email: '', phone: '', message: '' })
        setErrors({})
      }
    } catch (err) {
      setApiError('Network/CORS error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col lg:flex-row items-start justify-between gap-8 py-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold">EZ Labs — Build. Test. Launch.</h1>
            <p className="mt-4 text-slate-600">A clean, human-friendly landing page built for the Front-End intern assignment.</p>
            <div className="mt-6 flex gap-3">
              <a href="#contact" className="bg-sky-600 text-white px-4 py-2 rounded-md">Contact Us</a>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="bg-white border rounded-2xl p-6 shadow">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-indigo-500 to-sky-400 flex items-center justify-center text-white font-bold">EZ</div>
                <div>
                  <h3 className="font-semibold">Ready to scale?</h3>
                  <p className="text-sm text-slate-500">Simple UI, responsive layout and contact form integration.</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section id="features" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-lg shadow-sm">
            <h4 className="font-semibold">Responsive by default</h4>
            <p className="mt-2 text-sm text-slate-500">Mobile-first design and accessible components.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-sm">
            <h4 className="font-semibold">Fast integration</h4>
            <p className="mt-2 text-sm text-slate-500">Contact form posts directly to assignment API.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-sm">
            <h4 className="font-semibold">Clean components</h4>
            <p className="mt-2 text-sm text-slate-500">Modular code ready for expansion.</p>
          </div>
        </section>

        <section id="contact" className="mt-12 bg-gradient-to-tr from-white via-slate-50 to-white p-6 rounded-2xl">
          <div className="max-w-3xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div>
              <h2 className="text-2xl font-semibold">Contact Us</h2>
              <p className="mt-2 text-slate-600">Fill the form and we will get back to you. On success it shows \"Form Submitted\".</p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-lg p-6 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600">Name</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:ring-1 ${errors.name ? 'border-red-400' : 'border-slate-200'}`} placeholder="Your full name" />
                  {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600">Email</label>
                  <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:ring-1 ${errors.email ? 'border-red-400' : 'border-slate-200'}`} placeholder="you@example.com" />
                  {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-600">Phone</label>
                  <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:ring-1 ${errors.phone ? 'border-red-400' : 'border-slate-200'}`} placeholder="9XXXXXXXXX" />
                  {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-600">Message</label>
                  <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={4} className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:ring-1 ${errors.message ? 'border-red-400' : 'border-slate-200'}`} placeholder="Tell us what you need help with" />
                  {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <button type="submit" className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-md shadow-sm transition disabled:opacity-60" disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message'}
                </button>

                <button type="button" onClick={() => { setForm({ name: '', email: '', phone: '', message: '' }); setErrors({}); setApiError(''); setSuccess(false); }} className="text-sm text-slate-600">Reset</button>
              </div>

              <div className="mt-4">
                {apiError && <p className="text-sm text-red-600">{apiError}</p>}
                {success && <p className="text-sm text-green-600 font-medium">Form Submitted</p>}
              </div>
            </form>
          </div>
        </section>

        <footer className="mt-12 text-center text-sm text-slate-500">© {new Date().getFullYear()} EZ Labs - Demo</footer>
      </div>
    </main>
  )
}