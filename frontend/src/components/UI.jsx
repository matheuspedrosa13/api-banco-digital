export function StatCard({ label, value, sub, icon, accent }) {
  return (
    <div className="stat-card" style={{ '--accent': accent }}>
      <span className="stat-icon">{icon}</span>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-sub">{sub}</div>
    </div>
  )
}

export function Card({ title, icon, children }) {
  return (
    <div className="card">
      {title && <div className="card-title"><span>{icon}</span> {title}</div>}
      {children}
    </div>
  )
}

export function ResBox({ children }) {
  return <pre className="res-box">{children || 'aguardando ação...'}</pre>
}

export function Badge({ type, children }) {
  return <span className={`badge badge-${type}`}>{children}</span>
}
