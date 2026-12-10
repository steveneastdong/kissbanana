import { useEffect, useMemo, useState } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import { config } from './config.js'
import { detectPlatform } from './platform.js'
import { languages, messages, initialLang } from './i18n.js'
import { AppleIcon, AndroidIcon, GooglePlayIcon, ShieldIcon, DownloadIcon, LinkIcon } from './icons.jsx'

const POSTERS = [
  ['#ff3d8c', '#3b0a1f'], ['#ffcd30', '#2a1d00'], ['#ff8a50', '#2b0d05'], ['#9b5cff', '#16082e'],
  ['#ff2a86', '#20030f'], ['#ffd21c', '#241900'], ['#ff6e8c', '#2a0710'], ['#ffaa50', '#291303'],
  ['#ff3d8c', '#1d0611'], ['#ffb800', '#271a00'], ['#c25cff', '#1a0726'], ['#ff6e8c', '#2a0710'],
]

function Wordmark() {
  return (
    <div className="wordmark">
      <img src="./logo.svg" alt="" />
      <div>
        <p className="wordmark-name">
          <span className="kiss">kiss</span>banana<sup>AI</sup>
        </p>
        <p className="wordmark-domain">{config.domain}</p>
      </div>
    </div>
  )
}

function Modal({ open, onClose, children, className = '' }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="backdrop" onClick={onClose}>
      <div className={`sheet ${className}`} role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  )
}

export default function App() {
  const platform = useMemo(() => detectPlatform(), [])
  const [lang, setLang] = useState(initialLang)
  const [dialog, setDialog] = useState(null) // 'inApp' | 'android' | { qr: url, label }
  const t = messages[lang]

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang
    localStorage.setItem('lang', lang)
  }, [lang])

  const stores = [
    {
      id: 'ios',
      url: config.ios.url,
      icon: <AppleIcon className="store-icon" />,
      label: config.ios.enterprise ? t.ios : 'App Store',
      version: config.ios.version,
    },
    {
      id: 'android',
      url: config.android.apkUrl,
      icon: <AndroidIcon className="store-icon" />,
      label: t.apk,
      version: config.android.version,
      size: config.android.size,
    },
  ]
  if (platform.os === 'android') stores.reverse()

  function handleStoreClick(e, store) {
    if (!store.url) {
      e.preventDefault()
      return
    }
    if (platform.inAppBrowser) {
      e.preventDefault()
      setDialog('inApp')
      return
    }
    if (platform.os === 'desktop') {
      e.preventDefault()
      setDialog({ qr: location.href.split('#')[0], label: store.label })
      return
    }
    if (store.id === 'android') setDialog('android')
    if (store.id === 'ios' && config.ios.enterprise) setDialog('ios')
  }

  const closeDialog = () => setDialog(null)

  return (
    <main>
      {platform.inAppBrowser && (
        <button type="button" className="inapp-banner" onClick={() => setDialog('inApp')}>
          {t.inApp.banner} ›
        </button>
      )}

      <header className="hero">
        <div className="lang" role="group" aria-label="Language">
          {languages.map((l) => (
            <button key={l.code} type="button" aria-pressed={lang === l.code} onClick={() => setLang(l.code)}>
              {l.label}
            </button>
          ))}
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="poster-wall">
            {POSTERS.map(([a, b], i) => (
              <span key={i} style={{ '--a': a, '--b': b }} />
            ))}
          </div>
          <div className="glow" />
        </div>

        <div className="hero-content">
          <Wordmark />
          <h1>
            {t.title[0]} <strong>{config.appName}</strong>
            {t.title[1]}
          </h1>
          <p className="subtitle">{t.subtitle}</p>

          <div className="stores">
            {stores.map((s) => {
              const enabled = Boolean(s.url)
              const highlighted = platform.os === s.id
              return (
                <a
                  key={s.id}
                  className={`store${highlighted ? ' is-current' : ''}`}
                  href={enabled ? s.url : undefined}
                  aria-disabled={!enabled}
                  download={enabled && s.id === 'android' && !/^https?:/.test(s.url) ? '' : undefined}
                  onClick={(e) => handleStoreClick(e, s)}
                >
                  {s.icon}
                  <span>
                    <small>{enabled ? t.downloadOn : t.comingSoon}</small>
                    <b>{s.label}</b>
                  </span>
                </a>
              )
            })}
          </div>

          <p className="detected">
            <ShieldIcon className="detected-icon" />
            {t.detected[platform.os]}
            {platform.os !== 'desktop' && (
              <span className="muted">
                {' · '}
                {t.version} {config[platform.os].version}
                {platform.os === 'android' && config.android.size ? ` · ${config.android.size}` : ''}
              </span>
            )}
          </p>

          {config.android.googlePlayUrl && platform.os !== 'ios' && (
            <a className="play-link" href={config.android.googlePlayUrl} target="_blank" rel="noopener noreferrer">
              <GooglePlayIcon className="play-icon" />
              {t.googlePlay}
            </a>
          )}
        </div>
      </header>

      <div className="page-body">
        {config.websites.length > 0 && (
          <section className="websites" aria-labelledby="websites-title">
            <h2 id="websites-title">{t.websites}</h2>
            <ul>
              {config.websites.map((w) => (
                <li key={w.url} className="website">
                  <div className="website-info">
                    <h3>{w.name[lang] ?? w.name.en}</h3>
                    <p>{w.url}</p>
                  </div>
                  <a className="visit" href={w.url} target="_blank" rel="noopener noreferrer">
                    {t.visit}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="help-cards">
          {t.help.map(([title, body], i) => {
            const Icon = [DownloadIcon, LinkIcon, ShieldIcon][i]
            return (
              <article key={title}>
                <h2>
                  <Icon className="help-icon" />
                  {title}
                </h2>
                <p>{body}</p>
              </article>
            )
          })}
        </section>

        <footer>
          <div className="footer-row">
            <Wordmark />
            <nav>
              {config.termsUrl && <a href={config.termsUrl}>{t.terms}</a>}
              {config.helpUrl && <a href={config.helpUrl}>{t.helpCenter}</a>}
            </nav>
          </div>
          <p>
            © {new Date().getFullYear()} {config.appName}. {t.rights}
          </p>
        </footer>
      </div>

      <Modal open={dialog === 'inApp'} onClose={closeDialog} className="inapp-sheet">
        <div className="inapp-arrow" aria-hidden="true" />
        <h2>{t.inApp.title}</h2>
        <ol>
          {t.inApp.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <button type="button" className="primary" onClick={closeDialog}>
          {t.inApp.ok}
        </button>
      </Modal>

      <Modal open={dialog === 'ios'} onClose={closeDialog}>
        <h2>{t.iosGuide.title}</h2>
        <ol>
          {t.iosGuide.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <p className="sheet-note">{t.iosGuide.note}</p>
        <button type="button" className="primary" onClick={closeDialog}>
          {t.iosGuide.ok}
        </button>
      </Modal>

      <Modal open={dialog === 'android'} onClose={closeDialog}>
        <h2>{t.androidGuide.title}</h2>
        <ol>
          {t.androidGuide.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <button type="button" className="primary" onClick={closeDialog}>
          {t.androidGuide.ok}
        </button>
      </Modal>

      <Modal open={Boolean(dialog?.qr)} onClose={closeDialog} className="qr-sheet">
        <div className="qr-heading">
          <h2>{t.qr.title}</h2>
          <button type="button" className="close" aria-label={t.qr.close} onClick={closeDialog}>
            ×
          </button>
        </div>
        <p>{t.qr.hint}</p>
        {dialog?.qr && (
          <div className="qr-box">
            <QRCodeCanvas value={dialog.qr} size={448} marginSize={2} />
            <span>{dialog.label}</span>
          </div>
        )}
      </Modal>
    </main>
  )
}
