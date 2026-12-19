import { useState } from 'react'
import { BRANCHES, type SimpleIcon, type Tech } from './stackData'

function Logo({ tech }: { tech: Tech }) {
  const icon = tech.icon as SimpleIcon
  const isSimple = typeof icon === 'object' && icon !== null && 'path' in icon
  return (
    <svg viewBox="0 0 24 24" className="leaf__logo" aria-hidden="true">
      {isSimple ? <path d={icon.path} fill="currentColor" /> : (tech.icon as React.ReactNode)}
    </svg>
  )
}

export default function StackTree({ root, hint, branches }: { root: string; hint: string; branches: string[] }) {
  const [hot, setHot] = useState<number | null>(null)
  const total = BRANCHES.reduce((n, b) => n + b.length, 0)

  return (
    <div className="tree">
      <div className="tree__root reveal">
        <span className="tree__root-dot" />
        <strong>{root}</strong>
        <span className="tree__count">{total}</span>
        <span className="tree__hint">{hint}</span>
      </div>

      <ul className="tree__branches">
        {BRANCHES.map((leaves, i) => (
          <li
            key={i}
            className={`branch reveal ${hot === i ? 'is-hot' : ''} ${hot !== null && hot !== i ? 'is-dim' : ''}`}
            style={{ '--d': `${i * 70}ms` } as React.CSSProperties}
            onPointerEnter={() => setHot(i)}
            onPointerLeave={() => setHot(null)}
          >
            <span className="branch__elbow" aria-hidden="true" />
            <div className="branch__node">
              <span>{branches[i]}</span>
              <small>{leaves.length}</small>
            </div>
            <span className="branch__stem" aria-hidden="true" />
            <div className="branch__leaves">
              {leaves.map((tech, j) => (
                <span
                  key={tech.name}
                  className="leaf"
                  style={{ '--brand': tech.color, '--j': j } as React.CSSProperties}
                  title={tech.name}
                >
                  <Logo tech={tech} />
                  <span className="leaf__name">{tech.name}</span>
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
