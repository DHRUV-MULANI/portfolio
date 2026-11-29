import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Terminal, MapPin, ShieldCheck, Download, Shield, Code2, Cpu } from 'lucide-react'
import { personal } from '../data/portfolio'

const HeroScene = lazy(() => import('../components/HeroScene'))

const variants = {
  container: {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  },
  item: {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  },
}

const roles = [
  { icon: Shield, label: 'Cybersecurity' },
  { icon: Code2, label: 'Development' },
  { icon: Cpu, label: 'Tech & Innovation' },
]

export default function HeroSection() {
  return (
    <>
      <section id="hero" className="hero-editorial">
        {/* Dark-purple portfolio banner used as a layered background, not a raw image */}
        <div className="hero-banner-backdrop" aria-hidden="true" />
        <div className="hero-banner-veil" aria-hidden="true" />
        <div className="hero-ambient-glow" aria-hidden="true" />

        <div className="container">
          <div className="hero-main-layout">
            <motion.div
              className="hero-editorial-content"
              variants={variants.container}
              initial="hidden"
              animate="show"
            >
              {/* Banner welcome line */}
              <motion.div className="hero-welcome-badge" variants={variants.item}>
                <span className="badge-prompt">&gt;</span>
                <span>WELCOME TO MY PORTFOLIO</span>
              </motion.div>

              {/* Main Title: DHruvvv.py with DH in distinct color */}
              <motion.h1 className="hero-display-title" variants={variants.item}>
                <span className="brand-dh">DH</span>
                <span className="brand-ruvvv">ruvvv</span>
                <span className="brand-py">.py</span>
              </motion.h1>

              {/* Roles & full name from the banner */}
              <motion.div className="hero-identity-line" variants={variants.item}>
                <span className="identity-name">Dhruv Mulani</span>
                <span className="identity-sep">/</span>
                <span className="identity-role">Cybersecurity Enthusiast · Developer · Problem Solver</span>
              </motion.div>

              <motion.div className="hero-fullname-line" variants={variants.item}>
                Dhruvkumar Rameshbhai Mulani
              </motion.div>

              {/* Core Philosophy Statement */}
              <motion.div className="hero-statement" variants={variants.item}>
                <div className="statement-lead">
                  I hack systems to <em>secure them.</em>
                </div>
                <p className="statement-body">
                  Exploring the digital world, one exploit, one project at a time — through{' '}
                  <strong>vulnerability research</strong>, <strong>VAPT</strong>, <strong>bug bounty</strong>, and{' '}
                  <strong>Python security automation</strong>.
                </p>
              </motion.div>

              {/* Banner role chips */}
              <motion.div className="hero-role-chips" variants={variants.item}>
                {roles.map(({ icon: Icon, label }) => (
                  <span key={label} className="hero-role-chip">
                    <Icon size={12} />
                    {label}
                  </span>
                ))}
              </motion.div>

              {/* Call to Actions */}
              <motion.div className="hero-action-row" variants={variants.item}>
                <a
                  href="#terminal-section"
                  className="btn btn-editorial-primary"
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector('#terminal-section')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  <Terminal size={15} />
                  <span>Launch Terminal</span>
                </a>

                <a
                  href="#projects"
                  className="btn btn-editorial-secondary"
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  <span>View Work</span>
                  <ArrowRight size={15} />
                </a>

                <a
                  href="/resume.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-editorial-ghost"
                  aria-label="Open Dhruv Mulani Resume in new tab"
                >
                  <Download size={14} />
                  <span>Resume</span>
                </a>
              </motion.div>

              {/* Clean Metrics Strip */}
              <motion.div className="hero-metrics-strip" variants={variants.item}>
                <div className="hero-metric-item">
                  <span className="metric-num">01</span>
                  <span className="metric-desc">Nat'l Bug Bounty Win</span>
                </div>
                <div className="metric-separator" />
                <div className="hero-metric-item">
                  <span className="metric-num">Top 3%</span>
                  <span className="metric-desc">TryHackMe Global</span>
                </div>
                <div className="metric-separator" />
                <div className="hero-metric-item">
                  <span className="metric-num">3+</span>
                  <span className="metric-desc">Security Internships</span>
                </div>
              </motion.div>

              {/* Location & Status Bar */}
              <motion.div className="hero-location-bar" variants={variants.item}>
                <span className="location-tag">
                  <MapPin size={12} />
                  {personal.location}
                </span>
                <span className="dot-sep">·</span>
                <span className="status-live">
                  <span className="pulse-beacon" />
                  {personal.availability}
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3D core moved out of the hero so it never overlaps your banner photo */}
      <section id="crypto-core" className="crypto-core-section">
        <div className="container">
          <div className="section-label">
            <span className="eyebrow">01.1 // INTERACTIVE ARTIFACT</span>
          </div>
          <div className="section-title-row">
            <h2 className="section-title">
              Cryptographic core<span className="title-accent-dot">.</span>
            </h2>
            <div className="section-counter-badge">ZERO-KNOWLEDGE ENGINEERING</div>
          </div>
          <p className="section-subtitle">
            An interactive 3D visualization of layered encryption — the same thinking behind CryptaVault's client-side storage.
          </p>

          <div className="hero-visual-frame crypto-core-frame">
            <div className="frame-clean-bar">
              <span className="bar-tag">3D // CRYPTOGRAPHIC CORE</span>
              <span className="bar-status">
                <ShieldCheck size={12} className="text-accent" />
                INTERACTIVE
              </span>
            </div>

            <div className="frame-canvas-area" aria-hidden="true">
              <Suspense
                fallback={
                  <div className="canvas-fallback-loader">
                    <div className="fallback-ring" />
                    <span className="fallback-text">INITIALIZING 3D...</span>
                  </div>
                }
              >
                <HeroScene />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
