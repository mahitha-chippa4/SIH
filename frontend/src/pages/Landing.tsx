import { Link } from 'react-router-dom'
import './landing.css'

export default function Landing() {
  return (
    <div className="site">
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">
            <span className="brand-mark" />
            <span className="brand-name">AI Rail Control</span>
          </div>
          <nav className="nav">
            <a href="#about">About</a>
            <a href="#features">Features</a>
            <a href="#kpis">KPIs</a>
            <a href="#contact">Contact</a>
            <Link className="btn btn-primary" to="/simulator">Launch Simulator</Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="starfield" aria-hidden />
          <div className="container hero-inner">
            <div className="hero-copy">
              <h1>Optimizing Train Flow with AI Precision</h1>
              <p>
                A modern control layer that optimizes block utilization, reduces delays,
                and elevates operational safety using real‑time inference.
              </p>
              <div className="hero-cta">
                <Link className="btn btn-primary" to="/simulator">Try Live Simulator</Link>
                <a className="btn btn-ghost" href="#features">Explore Features</a>
              </div>
            </div>
            <div className="orbitarium" aria-hidden>
              <div className="orbit ring-1" />
              <div className="orbit ring-2" />
              <div className="orbit ring-3" />
              <div className="orbit ring-4" />
              <div className="planet core" />
              <div className="planet p1" />
              <div className="planet p2" />
              <div className="planet p3" />
              <div className="planet p4" />
              <div className="planet p5" />
              <div className="sprites">
                <img className="sprite rogue" src="/assets/pixel-rogue.png" alt="" />
                <img className="sprite astro" src="/assets/pixel-astronaut.png" alt="" />
                <img className="sprite monkey" src="/assets/pixel-monkey.png" alt="" />
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="features">
          <div className="container">
            <div className="section-head">
              <h2>Why it matters</h2>
              <p>Throughput gains without compromising safety, powered by explainable AI.</p>
            </div>
            <div className="feature-grid">
              <div className="card">
                <h3>Real‑time Decisions</h3>
                <p>Continuously evaluates routes, priorities, and headways for optimal flow.</p>
              </div>
              <div className="card">
                <h3>Delay Mitigation</h3>
                <p>Predicts conflicts and suggests interventions to keep the network moving.</p>
              </div>
              <div className="card">
                <h3>Operational Safety</h3>
                <p>Respects interlocking and block constraints with auditable logic.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="kpis" className="kpis">
          <div className="container kpis-inner">
            <div className="kpi">
              <span className="kpi-value">+18%</span>
              <span className="kpi-label">Section Throughput</span>
            </div>
            <div className="kpi">
              <span className="kpi-value">-32%</span>
              <span className="kpi-label">Average Delay</span>
            </div>
            <div className="kpi">
              <span className="kpi-value">99.9%</span>
              <span className="kpi-label">Block Safety</span>
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <div className="container about-inner">
            <div className="about-copy">
              <h2>How it works</h2>
              <p>
                Our controller consumes live block states and train positions via WebSocket,
                computes optimal dispatching strategies using learned policies, and issues
                safe commands to minimize bottlenecks.
              </p>
            </div>
            <div className="about-media" aria-hidden>
              <div className="diagram" />
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="site-footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} AI Rail Control</p>
          <a href="mailto:contact@example.com" className="link">contact@example.com</a>
        </div>
      </footer>
    </div>
  )
}


