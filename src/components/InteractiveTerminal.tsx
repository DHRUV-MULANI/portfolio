import { useState, useRef, useEffect } from 'react'
import { Terminal, Shield, Play, CornerDownLeft, Maximize2, Minimize2, Trash2 } from 'lucide-react'

interface HistoryEntry {
  command: string
  output: React.ReactNode
  timestamp: string
}

const COMMAND_HELP = [
  { cmd: 'whoami', desc: 'Display researcher profile & clearance' },
  { cmd: 'skills', desc: 'Offensive toolchains, protocols & languages' },
  { cmd: 'projects', desc: 'CryptaVault, LOGify & OOB Tunnels' },
  { cmd: 'ctf', desc: 'Zero Trace, KPMG CTF ranks & published writeups' },
  { cmd: 'cve', desc: 'Disclosed vulnerabilities & Bug Bounty findings' },
  { cmd: 'exp', desc: 'Three security roles & field tenure' },
  { cmd: 'thm', desc: 'TryHackMe metrics & global standing' },
  { cmd: 'contact', desc: 'Direct encrypted communication channels' },
  { cmd: 'clear', desc: 'Flush terminal buffer' },
]

export default function InteractiveTerminal() {
  const [inputVal, setInputVal] = useState('')
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      command: 'sys.init --verbose',
      timestamp: '00:01:14',
      output: (
        <div className="terminal-init-output">
          <div className="term-line success">
            [+] SECURITY CORE INITIALIZED // OPERATOR: DHRUV MULANI
          </div>
          <div className="term-line info">
            [*] TARGET ENVIRONMENT: IITRAM CS / OFFENSIVE SECURITY LABS
          </div>
          <div className="term-line warning">
            [!] TYPE OR CLICK ANY QUICK COMMAND BELOW TO QUERY RESEARCH DATA
          </div>
        </div>
      ),
    },
  ])
  const [isExpanded, setIsExpanded] = useState(false)
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const isInitialMount = useRef(true)

  useEffect(() => {
    // Prevent scrolling on initial mount so page always starts at top
    if (isInitialMount.current) {
      isInitialMount.current = false
      return
    }
    // Only scroll the internal terminal container, NEVER the browser window
    if (viewportRef.current) {
      viewportRef.current.scrollTop = viewportRef.current.scrollHeight
    }
  }, [history])

  const executeCommand = (cmdRaw: string) => {
    const cmd = cmdRaw.trim().toLowerCase()
    const now = new Date().toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })

    if (!cmd) return

    if (cmd === 'clear') {
      setHistory([])
      setInputVal('')
      return
    }

    let resultNode: React.ReactNode = null

    switch (cmd) {
      case 'help':
        resultNode = (
          <div className="term-output-block">
            <div className="term-subheading">AVAILABLE TERMINAL COMMANDS:</div>
            <div className="term-cmd-grid">
              {COMMAND_HELP.map((item) => (
                <div key={item.cmd} className="term-cmd-row">
                  <span className="term-cmd-name">{item.cmd}</span>
                  <span className="term-cmd-dots">..................</span>
                  <span className="term-cmd-desc">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        )
        break

      case 'whoami':
        resultNode = (
          <div className="term-output-block">
            <div className="term-line highlight">
              IDENTIFIER: Dhruv Mulani [Computer Engineering @ IITRAM, Final Year]
            </div>
            <div className="term-line">
              ROLE: Cybersecurity Practitioner & Vulnerability Researcher
            </div>
            <div className="term-line warning">
              MOTTO: "I hack systems to secure them."
            </div>
            <div className="term-line">
              FOCUS: VAPT, Web &amp; API Security, Bug Bounty, CTFs, Python Automation
            </div>
            <div className="term-line text-muted">
              LOCATION: Ahmedabad, Gujarat, India // FINAL YEAR @ IITRAM, GRADUATING 2027
            </div>
          </div>
        )
        break

      case 'skills':
        resultNode = (
          <div className="term-output-block">
            <div className="term-subheading">ARSENAL & RECON TOOLS:</div>
            <div className="term-line">
              <span className="term-tag">SECURITY:</span> VAPT, Web &amp; API Testing, OWASP Testing, Bug Bounty, Red Teaming, OSINT, IMINT, Windows Forensics, CTFs
            </div>
            <div className="term-line">
              <span className="term-tag">TOOLS:</span> Burp Suite, Nmap, Metasploit, SQLMap, Nessus, Wireshark, Linux, Git, Docker
            </div>
            <div className="term-line">
              <span className="term-tag">AUTOMATION:</span> Python security tools &amp; scripting
            </div>
            <div className="term-line">
              <span className="term-tag">LANGUAGES:</span> Python, C, C++, JavaScript, HTML/CSS
            </div>
          </div>
        )
        break

      case 'projects':
        resultNode = (
          <div className="term-output-block">
            <div className="term-subheading">SELECTED PROJECTS:</div>
            <div className="term-line">
              01 <span className="term-highlight">CryptaVault</span> — client-side encrypted storage, chunked AES-256-GCM, zero-knowledge web + mobile.
              <br />
              <span className="text-muted">└ React · FastAPI · Python · Flutter · github.com/DHRUV-MULANI/CryptaVault</span>
            </div>
            <div className="term-line">
              02 <span className="term-highlight">LOGify</span> — log management platform pairing a CLI agent with a cloud dashboard.
              <br />
              <span className="text-muted">└ CLI Agent · Cloud Dashboard · github.com/DHRUV-MULANI/LOGify</span>
            </div>
            <div className="term-line">
              03 <span className="term-highlight">OOB Tunnels</span> — Cloudflare Tunnel + ngrok TCP callbacks with DNS sync and systemd.
              <br />
              <span className="text-muted">└ Cloudflare · ngrok · systemd · github.com/DHRUV-MULANI/oob-tunnels</span>
            </div>
          </div>
        )
        break

      case 'cve':
      case 'bounty':
      case 'vulns':
        resultNode = (
          <div className="term-output-block">
            <div className="term-subheading">SIGNIFICANT SECURITY FINDINGS:</div>
            <div className="term-box-critical">
              <div className="term-box-title">[CRITICAL] SarthiBus Platform — Financial Logic Tampering</div>
              <div className="term-box-desc">
                Identified client-server validation flaw permitting arbitrary transaction parameter modification.
                Reported responsibly with PoC. Assisted engineering team in patching. Awarded Certificate of Appreciation.
              </div>
            </div>
            <div className="term-box-highlight">
              <div className="term-box-title">[COMPETITION] Cyber Shadez '26 National TechFest</div>
              <div className="term-box-desc">
                1st Place Winner in Bug Bounty track — simulated corporate network compromise & vulnerability triage.
              </div>
            </div>
          </div>
        )
        break

      case 'exp':
      case 'experience':
        resultNode = (
          <div className="term-output-block">
            <div className="term-subheading">OPERATIONAL TRACK RECORD (FIELD EXPERIENCE):</div>
            <div className="term-line">
              <span className="term-highlight">01. Cyber Octet</span> (Nov 2025 – Nov 2026 · <span className="term-highlight">1 Year</span>) — VAPT Intern
              <br />
              <span className="text-muted">
                └ Vulnerability assessments &amp; basic penetration tests on web apps and systems with Burp Suite, Nmap, and OWASP methodology.
              </span>
            </div>
            <div className="term-line">
              <span className="term-highlight">02. SarthiBus</span> (Aug 2025 – Dec 2025 · <span className="term-highlight">5 Months</span>) — Bug Hunter
              <br />
              <span className="text-muted">
                └ Reported financial tampering vulnerability, helped implement fixes, awarded Certificate of Appreciation.
              </span>
            </div>
            <div className="term-line">
              <span className="term-highlight">03. CodTech</span> (Jan 2025 – Mar 2025 · <span className="term-highlight">3 Months</span>) — Cybersecurity and Ethical Hacking Intern
              <br />
              <span className="text-muted">
                └ Built a file integrity checking system, ran pentests &amp; API audits, implemented real-time threat detection.
              </span>
            </div>
          </div>
        )
        break

      case 'thm':
      case 'tryhackme':
        resultNode = (
          <div className="term-output-block">
            <div className="term-subheading">TRYHACKME METRICS:</div>
            <div className="term-line success">
              RANK: Top 3% Globally // USERNAME: Boss.Hack3r
            </div>
            <div className="term-line">
              PROFILE: https://tryhackme.com/p/Boss.Hack3r
            </div>
            <div className="term-line">
              ROOMS: Network Pivoting, Active Directory, Web App Security, Privilege Escalation
            </div>
          </div>
        )
        break

      case 'ctf':
      case 'writeups':
      case 'achievements':
        resultNode = (
          <div className="term-output-block">
            <div className="term-subheading">COMPETITIVE CTFS &amp; PUBLISHED WRITEUPS:</div>
            <div className="term-line success">
              🏅 <span className="term-highlight">Zero Trace CTF 2026 (Hacklido, Team Cyber Devil)</span> — 4TH PLACE OVERALL
              <br />
              <span className="text-muted">
                └ 18 Solves (Web, Pwn, Crypto, Forensics, OSINT). Repo: <a href="https://github.com/DHRUV-MULANI/zero-trace-ctf-writeups" target="_blank" rel="noreferrer" className="term-link">github.com/DHRUV-MULANI/zero-trace-ctf-writeups</a>
              </span>
            </div>
            <div className="term-line success">
              🏅 <span className="term-highlight">KPMG CTF 2026 Campus Edition</span> — 610 / 680 POINTS
              <br />
              <span className="text-muted">
                └ 33 Walkthroughs across 10 categories, 31 flags. Repo: <a href="https://github.com/DHRUV-MULANI/kpmg-ctf-2026-writeups" target="_blank" rel="noreferrer" className="term-link">github.com/DHRUV-MULANI/kpmg-ctf-2026-writeups</a>
              </span>
            </div>
            <div className="term-line">
              🏆 <span className="term-highlight">Cyber Shadez ’26 National TechFest</span> — WINNER (1st Place Bug Bounty)
            </div>
            <div className="term-line">
              🎖️ <span className="term-highlight">ISEA-ISAP CTF ’26 (IIT Madras)</span> — 14TH PLACE (1,613 Points)
            </div>
            <div className="term-line">
              ⚡ <span className="term-highlight">TryHackMe Standing</span> — Top 3% Globally (Boss.Hack3r)
            </div>
          </div>
        )
        break

      case 'contact':
        resultNode = (
          <div className="term-output-block">
            <div className="term-subheading">COMMUNICATION ENDPOINTS:</div>
            <div className="term-line">
              EMAIL: <a href="mailto:dhruvmulani.work@gmail.com" className="term-link">dhruvmulani.work@gmail.com</a>
            </div>
            <div className="term-line">
              PHONE: <a href="tel:+918758821755" className="term-link">+91 8758821755</a>
            </div>
            <div className="term-line">
              LOCATION: <span className="term-highlight">Ahmedabad, Gujarat, India (UTC+5:30)</span>
            </div>
            <div className="term-line">
              DISPATCH: <span className="term-highlight">Direct Encrypted Transmission &lt;24h SLA</span>
            </div>
            <div className="term-line">
              LINKEDIN: <a href="https://linkedin.com/in/dhruv-mulani" target="_blank" rel="noreferrer" className="term-link">linkedin.com/in/dhruv-mulani</a>
            </div>
            <div className="term-line">
              GITHUB: <a href="https://github.com/DHRUV-MULANI" target="_blank" rel="noreferrer" className="term-link">github.com/DHRUV-MULANI</a>
            </div>
            <div className="term-line">
              WEBSITE: <a href="https://dhruvmulani.com" target="_blank" rel="noreferrer" className="term-link">dhruvmulani.com</a>
            </div>
          </div>
        )
        break

      default:
        resultNode = (
          <div className="term-line error">
            [x] Command not recognized: '{cmdRaw}'. Type <span className="term-highlight">help</span> or click quick pills below.
          </div>
        )
    }

    setHistory((prev) => [
      ...prev,
      {
        command: cmdRaw,
        timestamp: now,
        output: resultNode,
      },
    ])
    setInputVal('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal)
    }
  }

  return (
    <div className={`cyber-terminal-card ${isExpanded ? 'expanded' : ''}`}>
      {/* Terminal Titlebar */}
      <div className="terminal-titlebar">
        <div className="titlebar-controls">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <div className="titlebar-center">
          <Terminal size={13} className="term-icon" />
          <span className="titlebar-text">dhruv@sec-ops:~ [BASH / VULN-RECON]</span>
        </div>
        <div className="titlebar-actions">
          <button
            onClick={() => setHistory([])}
            className="action-btn"
            title="Clear buffer"
            aria-label="Clear terminal"
          >
            <Trash2 size={13} />
          </button>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="action-btn"
            title={isExpanded ? 'Restore' : 'Maximize'}
            aria-label="Toggle size"
          >
            {isExpanded ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
          </button>
        </div>
      </div>

      {/* Terminal Log Viewport */}
      <div
        ref={viewportRef}
        className="terminal-viewport"
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((item, idx) => (
          <div key={idx} className="terminal-history-item">
            <div className="terminal-prompt-line">
              <span className="prompt-user">dhruv@sec-ops</span>
              <span className="prompt-colon">:</span>
              <span className="prompt-path">~</span>
              <span className="prompt-dollar">$</span>
              <span className="prompt-cmd">{item.command}</span>
              <span className="prompt-time">{item.timestamp}</span>
            </div>
            <div className="terminal-output-container">{item.output}</div>
          </div>
        ))}

        {/* Active Input Line */}
        <div className="terminal-input-line">
          <span className="prompt-user">dhruv@sec-ops</span>
          <span className="prompt-colon">:</span>
          <span className="prompt-path">~</span>
          <span className="prompt-dollar">$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type 'help' or click quick pills..."
            className="terminal-text-input"
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command input"
          />
          <button
            onClick={() => executeCommand(inputVal)}
            className="terminal-send-btn"
            aria-label="Execute command"
          >
            <CornerDownLeft size={13} />
          </button>
        </div>
      </div>

      {/* Quick Action Chips Bar */}
      <div className="terminal-chips-bar">
        <span className="chips-hint">QUICK EXEC:</span>
        <div className="chips-scroll">
          {['whoami', 'skills', 'projects', 'ctf', 'cve', 'exp', 'thm', 'contact', 'help', 'clear'].map((c) => (
            <button
              key={c}
              onClick={() => executeCommand(c)}
              className="quick-cmd-chip"
            >
              <Play size={9} />
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
