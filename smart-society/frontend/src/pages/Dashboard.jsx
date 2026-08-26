import StatCard from "../components/dashboard/StatCard";
import UsageCard from "../components/dashboard/UsageCard";
import QuickActions from "../components/dashboard/QuickActions";
import RecentActivity from "../components/dashboard/RecentActivity";

function Dashboard() {
  return (
    <div className="dashboard">

      {/* Welcome */}
      <section className="welcome-section">
        <div>
          <h1>
            Good Evening, Arjun! <span>👋</span>
          </h1>

          <p>Welcome back to Green Valley Residency</p>

          <div className="welcome-info">
            <span>📅 23 May, 2024</span>
            <span>☁️ 28°C</span>
            <span className="active-system">
              ● All Systems Active
            </span>
          </div>
        </div>

        <div className="building-image">
          <div className="building-overlay">
            <p>Green Valley Residency</p>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-grid">

        <StatCard
          type="health"
          title="Society Health Score"
          value="87"
          subtitle="Excellent • ↑ 6%"
          color="green"
        />

        <StatCard
          type="residents"
          title="Total Residents"
          value="248"
          subtitle="↑ 12 New this month"
          color="purple"
        />

        <StatCard
          type="maintenance"
          title="Maintenance Due"
          value="₹ 4,350"
          subtitle="Due from 18 Flats"
          color="orange"
        />

        <StatCard
          type="complaints"
          title="Open Complaints"
          value="12"
          subtitle="In Progress"
          color="pink"
        />

      </section>

      {/* Usage */}
      <section className="usage-grid">
        <UsageCard
          title="Energy Usage"
          percentage={62}
          description="Moderate Usage"
          type="energy"
        />

        <UsageCard
          title="Water Usage"
          percentage={45}
          description="Efficient Usage"
          type="water"
        />
      </section>

      {/* Quick Actions */}
      <QuickActions />

      {/* Bottom */}
      <RecentActivity />

    </div>
  );
}

export default Dashboard;