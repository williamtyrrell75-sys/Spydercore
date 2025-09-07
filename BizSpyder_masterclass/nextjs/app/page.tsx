
'use client'
import { useEffect, useRef, useState } from 'react'

type DLResp = { installer_url: string; license_key: string }

export default function Page() {
  const [showMain, setShowMain] = useState(false)
  const [key, setKey] = useState('')
  const [loading, setLoading] = useState(false)
  const [os, setOS] = useState<'win'|'mac'|'linux'|null>(null)
  const [muted, setMuted] = useState(true)
  const [rememberSkip, setRememberSkip] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const p = (navigator.userAgent || '').toLowerCase()
    if (p.includes('windows')) setOS('win')
    else if (p.includes('mac')) setOS('mac')
    else setOS('linux')

    const url = new URL(window.location.href)
    const ref = url.searchParams.get('ref')
    if (ref) localStorage.setItem('affiliate_ref', ref)

    if (localStorage.getItem('skip_intro') === '1') setShowMain(true)
  }, [])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = muted
    const start = async () => { try { await v.play() } catch { setTimeout(() => setShowMain(true), 1200) } }
    start()
  }, [muted])

  function skip() {
    if (rememberSkip) localStorage.setItem('skip_intro', '1')
    setShowMain(true)
  }

  async function dl(target: 'win'|'mac'|'linux') {
    setLoading(true)
    try {
      const res = await fetch('/api/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ os: target, ref: localStorage.getItem('affiliate_ref') || undefined })
      })
      const data: DLResp & { error?: string } = await res.json()
      if (!res.ok) { alert(data.error || 'Download failed'); return }
      setKey(data.license_key)
      try { await navigator.clipboard.writeText(data.license_key) } catch {}
      window.location.href = data.installer_url
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      {!showMain && (
        <div className="introLayer fadeIn">
          <video
            ref={videoRef}
            className="introVideo"
            src="/intro.mp4"
            poster="/intro-poster.jpg"
            playsInline
            muted={muted}
            autoPlay
            onEnded={() => setShowMain(true)}
          >
            <source src="/intro.webm" type="video/webm" />
            <source src="/intro.mp4" type="video/mp4" />
          </video>

          <div className="gradientTop" />

          <div className="logoMark">
            <img src="/logo-gold.png" alt="BizSpyder AI" />
            <div>BizSpyder <span style={{color:'#d4af37'}}>AI</span></div>
          </div>

          <button className="skipBtn" onClick={skip}>Skip</button>

          <div className="controls">
            <button className="toggle" onClick={() => setMuted(m => !m)}>
              {muted ? 'Sound: Off' : 'Sound: On'}
            </button>
            <button className="toggle" onClick={() => setRememberSkip(s => !s)}>
              {rememberSkip ? 'Skip next time: Yes' : 'Skip next time: No'}
            </button>
          </div>
        </div>
      )}

      <div className={`container ${showMain ? 'reveal' : 'hidden'}`}>
        <div className="card">
          <h1 style={{ marginTop: 0 }}>
            BizSpyder AI
            {os && <span className="badge">Detected: {os === 'win' ? 'Windows' : os === 'mac' ? 'macOS' : 'Linux'}</span>}
          </h1>
          <p>Select your OS. We’ll generate your license key and start the download.</p>

          <div style={{ margin: '12px 0' }}>
            <button className="btn" onClick={() => dl('win')} disabled={loading}>Windows</button>
            <button className="btn" onClick={() => dl('mac')} disabled={loading}>macOS</button>
            <button className="btn" onClick={() => dl('linux')} disabled={loading}>Linux</button>
          </div>

          {key && (
            <div className="keybox">
              <strong>Your license key:</strong><br />
              {key}<br />
              <small>Copied to clipboard.</small>
            </div>
          )}

          <div className="footer">Having trouble? Refresh the page and try again.</div>
        </div>
      </div>
    </div>
  )
}
