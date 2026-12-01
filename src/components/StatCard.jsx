function StatCard({ title, value, description, color }) {
  return (
    <div className={`stat-card ${color}`}>
      <span>{title}</span>
      <h2>{value}</h2>
      <p>{description}</p>
    </div>
  )
}

export default StatCard