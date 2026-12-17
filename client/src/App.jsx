import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API = 'http://localhost:5000/api/jobs'

function App() {
  const [jobs, setJobs] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [form, setForm] = useState({ company: '', role: '', status: 'Applied', location: '', link: '', notes: '' })

  const fetchJobs = async () => {
    try {
      const res = await axios.get(API)
      setJobs(res.data)
    } catch (err) { console.error(err) }
  }
  useEffect(() => { fetchJobs() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.company || !form.role) return alert('Company and Role are required')
    try {
      await axios.post(API, form)
      setForm({ company: '', role: '', status: 'Applied', location: '', link: '', notes: '' })
      fetchJobs()
    } catch (err) { alert('Failed to add job') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this job?')) return
    await axios.delete(`${API}/${id}`)
    fetchJobs()
  }

  const handleStatus = async (id, status) => {
    await axios.put(`${API}/${id}`, { status })
    fetchJobs()
  }

  const filtered = jobs.filter(j => {
    const matchSearch = (j.company + j.role).toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || j.status === filter
    return matchSearch && matchFilter
  })

  const count = (s) => jobs.filter(j => j.status === s).length

  return (
    <div className="container">
      <header>
        <h1>🎯 CareerTrack</h1>
        <p>Track your job applications in one place</p>
      </header>

      <div className="stats">
        <div className="card"><h2>{jobs.length}</h2><span>Total</span></div>
        <div className="card blue"><h2>{count('Applied')}</h2><span>Applied</span></div>
        <div className="card orange"><h2>{count('Interview')}</h2><span>Interview</span></div>
        <div className="card green"><h2>{count('Offer')}</h2><span>Offer</span></div>
      </div>

      <form onSubmit={handleSubmit} className="form">
        <input placeholder="Company * e.g. Google" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
        <input placeholder="Role * e.g. SDE Intern" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} />
        <input placeholder="Location e.g. Hyderabad" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
        <input placeholder="Job Link" value={form.link} onChange={e => setForm({ ...form, link: e.target.value })} />
        <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
          <option>Applied</option><option>Interview</option><option>Offer</option><option>Rejected</option>
        </select>
        <input placeholder="Notes" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
        <button type="submit">+ Add Application</button>
      </form>

      <div className="toolbar">
        <input placeholder="🔍 Search company / role..." value={search} onChange={e => setSearch(e.target.value)} />
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option>All</option><option>Applied</option><option>Interview</option><option>Offer</option><option>Rejected</option>
        </select>
      </div>

      <div className="grid">
        {filtered.length === 0 && <p className="empty">No jobs yet. Add your first application above!</p>}
        {filtered.map(job => (
          <div key={job._id} className="job-card">
            <div className="top"><h3>{job.company}</h3><span className={`badge ${job.status}`}>{job.status}</span></div>
            <p className="role">{job.role}</p>
            <p className="meta">{job.location || '—'} • {new Date(job.appliedDate || job.createdAt).toLocaleDateString()}</p>
            {job.link && <a href={job.link} target="_blank" rel="noreferrer">View Job ↗</a>}
            {job.notes && <p className="notes">{job.notes}</p>}
            <div className="actions">
              <select value={job.status} onChange={e => handleStatus(job._id, e.target.value)}>
                <option>Applied</option><option>Interview</option><option>Offer</option><option>Rejected</option>
              </select>
              <button className="del" onClick={() => handleDelete(job._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
export default App