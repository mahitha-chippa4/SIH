import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import '../global.css'
import './landing.css'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export default function RoutesConverter() {
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any | null>(null)

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null)
    setResult(null)
    const f = e.target.files?.[0] || null
    setFile(f)
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setResult(null)
    if (!file) {
      setError('Please choose a JSON file')
      return
    }
    if (!file.name.toLowerCase().endsWith('.json')) {
      setError('File must be a .json')
      return
    }
    try {
      setLoading(true)
      const form = new FormData()
      form.append('file', file)
      const resp = await fetch(`${API_BASE}/convert-routes`, { method: 'POST', body: form })
      if (!resp.ok) {
        const detail = await resp.json().catch(() => ({}))
        throw new Error(detail?.detail || `Request failed: ${resp.status}`)
      }
      const data = await resp.json()
      setResult(data)
    } catch (err: any) {
      setError(err?.message || 'Conversion failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="site">
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">
            <span className="brand-mark" />
            <span className="brand-name">AI Rail Control</span>
          </div>
          <nav className="nav">
            <div className="nav-pill">
              <Link className="nav-item" to="/">Home</Link>
              <Link className="nav-item" to="/simulator">Simulator</Link>
            </div>
          </nav>
        </div>
      </header>

      <main>
        <section className="features">
          <div className="container">
            <div className="section-head">
              <h2>Routes Converter</h2>
              <p>Upload exported JSON, convert, and preview the output.</p>
            </div>

            <form onSubmit={onSubmit} className="card" style={{ display: 'grid', gap: 12 }}>
              <input type="file" accept="application/json,.json" onChange={onFileChange} />
              <button className="btn btn-primary" disabled={loading} type="submit">
                {loading ? 'Converting…' : 'Convert'}
              </button>
              {error && <div className="card" style={{ borderColor: '#ef4444', color: '#ef4444' }}>{error}</div>}
            </form>

            {result && (
              <div className="card" style={{ marginTop: 16 }}>
                <h3 style={{ marginBottom: 8 }}>Output</h3>
                <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{JSON.stringify(result, null, 2)}</pre>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}


