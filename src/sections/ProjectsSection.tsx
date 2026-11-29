import { projects, githubProjects, personal } from '../data/portfolio'
import Reveal from '../components/Reveal'
import { Github, ArrowUpRight, ExternalLink, FolderGit2 } from 'lucide-react'

export default function ProjectsSection() {
  return (
    <section id="projects" className="section projects-editorial-section">
      <div className="container">
        <Reveal>
          <div className="section-label">
            <span className="eyebrow">05 // ENGINEERING &amp; TOOLING</span>
          </div>
          <div className="section-title-row">
            <h2 className="section-title">
              Selected projects<span className="title-accent-dot">.</span>
            </h2>
            <div className="section-counter-badge">SYSTEMS &amp; AUTOMATION</div>
          </div>
          <p className="section-subtitle">
            Security platforms and testing infrastructure built at the intersection of offensive security thinking and backend engineering — from zero-knowledge encryption to OOB callbacks.
          </p>
        </Reveal>

        {/* Featured Projects — sourced from src/data/portfolio.ts */}
        <div className="projects-editorial-list" style={{ marginTop: '48px' }}>
          {projects.map((project, idx) => (
            <Reveal key={project.id} delay={0.1 + idx * 0.1}>
              <article className="project-dossier-card">
                <div className="project-dossier-header">
                  <div className="dossier-project-id">
                    <span className="p-num">{project.number}</span>
                    <span className="p-sep">//</span>
                    <span className="p-badge">{project.badge}</span>
                  </div>
                  <div className="dossier-status-tag">STATUS: {project.status}</div>
                </div>

                <div className="project-dossier-grid">
                  <div className="project-info-side">
                    <h3 className="project-title-large">{project.title}</h3>
                    <div className="project-tagline-text">{project.tagline}</div>
                    <p className="project-desc-body">{project.description}</p>

                    <div className="project-specs-list">
                      {project.specs.map((spec) => (
                        <div key={spec.label} className="spec-row">
                          <span className="spec-label">{spec.label}</span>
                          <span className="spec-val">{spec.value}</span>
                        </div>
                      ))}
                      <div className="spec-row">
                        <span className="spec-label">TIMELINE:</span>
                        <span className="spec-val">{project.period}</span>
                      </div>
                    </div>

                    <div className="project-tech-pills">
                      {project.tags.map((tech) => (
                        <span key={tech} className="tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-links-row">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn"
                      >
                        <Github size={13} />
                        <span>Source on GitHub</span>
                        <ArrowUpRight size={12} />
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link-btn live"
                        >
                          <ExternalLink size={13} />
                          <span>Live Application</span>
                          <ArrowUpRight size={12} />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="project-interactive-preview">
                    <div className="mock-terminal-window">
                      <div className="mock-titlebar">
                        <div className="mock-dots">
                          <span className="m-dot red" />
                          <span className="m-dot yellow" />
                          <span className="m-dot green" />
                        </div>
                        <span className="mock-title">{project.preview.title}</span>
                      </div>

                      <div className="mock-body">
                        {project.preview.lines.map((line, lineIdx) => (
                          <div key={lineIdx} className={`mock-line ${line.level}`.trim()}>
                            {line.text}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* ============================================================ */}
        {/* Additional GitHub Repositories */}
        {/* ============================================================ */}
        <Reveal delay={0.35}>
          <div className="github-projects-subheading-wrap" style={{ marginTop: '64px', marginBottom: '24px' }}>
            <div className="section-label">
              <span className="eyebrow">05.1 // OPEN-SOURCE TOOLING &amp; WRITEUPS</span>
            </div>
            <div className="section-title-row">
              <h3 className="section-title" style={{ fontSize: '1.5rem' }}>
                More GitHub repositories<span className="title-accent-dot">.</span>
              </h3>
              <div className="section-counter-badge">GITHUB SOURCE REPOSITORIES</div>
            </div>
            <p className="section-subtitle">
              Automation frameworks, CTF writeups with full exploitation chains, and algorithmic research prototypes — pulled from the public GitHub profile.
            </p>
          </div>
        </Reveal>

        <div className="github-projects-cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {githubProjects.map((gp, idx) => (
            <Reveal key={gp.id} delay={idx * 0.08}>
              <div className="github-tool-card">
                <div className="gtc-topbar">
                  <div className="gtc-icon-wrap">
                    <FolderGit2 size={16} className="text-accent" />
                  </div>
                  <span className="gtc-lang-tag">{gp.language}</span>
                  <a
                    href={gp.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gtc-link-btn"
                    aria-label={`Open ${gp.title} repository on GitHub`}
                  >
                    <Github size={14} />
                    <ArrowUpRight size={13} />
                  </a>
                </div>

                <h4 className="gtc-title">
                  <a href={gp.githubUrl} target="_blank" rel="noopener noreferrer">
                    {gp.title}
                  </a>
                </h4>
                <div className="gtc-tagline">{gp.tagline}</div>
                <p className="gtc-desc">{gp.description}</p>

                <div className="gtc-tags-list">
                  {gp.tags.map((tag) => (
                    <span key={tag} className="gtc-tag-pill">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="gtc-footer">
                  <a
                    href={gp.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gtc-view-link"
                  >
                    <span>View Repository on GitHub</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* GitHub Repository CTA */}
        <Reveal delay={0.4}>
          <div className="projects-github-cta" style={{ marginTop: '48px' }}>
            <div className="cta-left">
              <Github size={24} className="text-accent" />
              <div>
                <div className="cta-title">Explore Complete Security Arsenal on GitHub</div>
                <div className="cta-desc">Audit scripts, red team toolchains, automation prototypes, and CTF writeups</div>
              </div>
            </div>
            <a
              href={personal.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-editorial-primary"
            >
              <span>View {personal.social.github.replace('https://', '')}</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
