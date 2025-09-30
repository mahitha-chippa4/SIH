import { Link } from 'react-router-dom'
import { useRef, useState, useLayoutEffect } from 'react'
import './landing.css'

export default function Landing() {
  const navContainerRef = useRef<HTMLDivElement | null>(null)
  const aboutRef = useRef<HTMLAnchorElement | null>(null)
  const featuresRef = useRef<HTMLAnchorElement | null>(null)
  const contactRef = useRef<HTMLAnchorElement | null>(null)
  const [activeKey, setActiveKey] = useState<'about' | 'features' | 'contact'>('about')
  const [astroLeft, setAstroLeft] = useState<number>(0)

  const refMap: Record<typeof activeKey, React.RefObject<HTMLAnchorElement>> = {
    about: aboutRef,
    features: featuresRef,
    contact: contactRef,
  }

  useLayoutEffect(() => {
    const container = navContainerRef.current
    const target = refMap[activeKey].current
    if (!container || !target) return
    const cRect = container.getBoundingClientRect()
    const tRect = target.getBoundingClientRect()
    const left = tRect.left - cRect.left + tRect.width / 2 - 14 // center minus half astro width
    setAstroLeft(left)
  }, [activeKey])
  return (
    <div className="site">
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">
            <span className="brand-mark" />
            <span className="brand-name">AI Rail Control</span>
          </div>
          <nav className="nav">
            <div className="nav-pill" ref={navContainerRef}>
              <img className="nav-astro" src="/assets/pixel-astronaut.png" alt="" style={{ left: astroLeft }} />
              <a ref={aboutRef} className={`nav-item ${activeKey==='about' ? 'active' : ''}`} href="#about" onClick={() => setActiveKey('about')}>About</a>
              <a ref={featuresRef} className={`nav-item ${activeKey==='features' ? 'active' : ''}`} href="#features" onClick={() => setActiveKey('features')}>Features</a>
              <a ref={contactRef} className={`nav-item ${activeKey==='contact' ? 'active' : ''}`} href="#contact" onClick={() => setActiveKey('contact')}>Contact</a>
            </div>
            <Link className="btn btn-primary" to="http://localhost:5175/">Launch Simulator</Link>
            <Link className="btn btn-primary" to="http://localhost:5174/">Optimizer</Link>
          </nav>
        </div>
      </header>

      <main>
        <section id="about" className="hero">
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
                <Link className="btn btn-primary" to="/simulator?mode=optimizer">Try Optimizer</Link>
                <img className="astro-gif" src="/assets/astro.gif" alt="" />
                <a className="btn btn-ghost" href="#features">Explore Features</a>
              </div>
            </div>
            <div className="hero-illustration" aria-hidden>
              <img className="train-hero" src="/assets/train-hero.png" alt="" />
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

        {null}

        <section id="how-it-works" className="about">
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
              <img className="how-gif" src="/assets/how-it-works.gif" alt="" />
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="site-footer">
        <div className="container footer-inner">
          <div className="footer-block">
            <h3 className="footer-title">Stay Connected</h3>
            <p className="footer-tag">Build for Better</p>
          </div>

          <div className="footer-block">
            <h4 className="footer-sub">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#features">Features</a></li>
            </ul>
          </div>

          <div className="footer-block">
            <h4 className="footer-sub">Contact Us</h4>
            <p className="footer-copy">VNR Vignana Jyothi Institute of Engineering and Technology</p>
            <p className="footer-copy">Email: <a href="mailto:mahitha.chippa05@gmail.com">mahitha.chippa05@gmail.com</a></p>
          </div>

          <div className="footer-block">
            <h4 className="footer-sub">Follow Us</h4>
            <div className="socials">
              <a className="social" href="#" aria-label="X">
                <img src="/assets/icon-x.png" alt="" />
              </a>
              <a className="social" href="#" aria-label="Instagram">
                <img src="/assets/icon-instagram.png" alt="" />
              </a>
              <a className="social" href="hwww.linkedin.com/in/mahitha-chippa-782304309" aria-label="LinkedIn">
                <img src="/assets/icon-linkedin.png" alt="" />
              </a>
              <a className="social" href="#" aria-label="Discord">
                <img src="/assets/icon-discord.png" alt="" />
              </a>
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} AI Rail Control</p>
        </div>
      </footer>
    </div>
  )
}


