/**
 * hematology.tw shared chrome: the site-switcher strip and the footer's bottom row.
 * The same file lives in every *.hematology.tw site (nhi, review, trials) and the
 * hub's static copy in hematology-hub/index.html — change them together.
 */
import type { ReactNode } from 'react'

export type HemaSite = 'hub' | 'nhi' | 'review' | 'trials'

const SITES: { id: HemaSite; label: string; href: string }[] = [
  { id: 'hub', label: 'hematology.tw', href: 'https://hematology.tw/' },
  { id: 'nhi', label: '事審救星', href: 'https://nhi.hematology.tw/' },
  { id: 'review', label: '考題練習', href: 'https://review.hematology.tw/' },
  { id: 'trials', label: '臨床試驗', href: 'https://trials.hematology.tw/' },
]

const C = { ink: '#1c1d26', muted: '#5d6072', line: '#e1e3ea', strip: '#c9cbd6', mark: '#e0574e' }

export function HemaLogo({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} aria-hidden="true">
      <rect width="120" height="120" rx="26" fill="#b3261e" />
      <path d="M41 28v66M41 70a24 24 0 0 1 48 0v24" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="65" cy="88" r="7" fill="#fff" />
    </svg>
  )
}

export function HemaStrip({ current, maxWidth = 1120 }: { current: HemaSite; maxWidth?: number }) {
  return (
    <nav aria-label="hematology.tw 網站" style={{ background: C.ink, fontSize: 13 }}>
      <div style={{ maxWidth, margin: '0 auto', padding: '0 16px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 20, minHeight: 36 }}>
        {SITES.map((s) =>
          s.id === current ? (
            <a key={s.id} href={s.href} aria-current="page" style={{ color: '#fff', fontWeight: 700, textDecoration: 'none', padding: '8px 0', borderBottom: `2px solid ${C.mark}` }}>
              {s.label}
            </a>
          ) : (
            <a key={s.id} href={s.href} className="hema-strip-link" style={{ color: C.strip, textDecoration: 'none', padding: '8px 0', borderBottom: '2px solid transparent' }}>
              {s.label}
            </a>
          ),
        )}
      </div>
    </nav>
  )
}

/** Footer: the site's own notes (children) above the shared row. */
export function HemaFooter({ children, maxWidth = 1120 }: { children?: ReactNode; maxWidth?: number }) {
  return (
    <footer style={{ borderTop: `1px solid ${C.line}`, background: '#fff', fontSize: 13, color: C.muted }}>
      <div style={{ maxWidth, margin: '0 auto', padding: '20px 16px' }}>
        {children ? <div style={{ lineHeight: 1.7, marginBottom: 12 }}>{children}</div> : null}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 20px' }}>
          <HemaLogo size={20} />
          <strong style={{ color: C.ink, fontWeight: 600 }}>成大醫院血液科</strong>
          <a href="https://hematology.tw/" className="hema-footer-link" style={{ color: C.muted }}>網站總覽</a>
          <a href="https://hematology.tw/privacy/" className="hema-footer-link" style={{ color: C.muted }}>隱私權政策</a>
          <span>系統維護 李欣學醫師</span>
        </div>
      </div>
    </footer>
  )
}
