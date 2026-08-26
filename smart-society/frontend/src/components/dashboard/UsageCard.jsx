function UsageCard({
  title,
  percentage,
  description,
  type = "energy",
}) {
  return (
    <div className="usage-card">
      <div className="usage-header">
        <h3>{title}</h3>
        <span>This Month⌄</span>
      </div>

      <div className="usage-value">
        {percentage}%
      </div>

      <p>{description}</p>

      <div className="progress">
        <div
          className={`progress-bar ${type}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <div className="usage-labels">
        <span>0%</span>
        <span>100%</span>
      </div>

      <div className="mini-chart">
        <span>〰〰╱╲〰╲╱〰╲╱</span>
      </div>
    </div>
  );
}

export default UsageCard;