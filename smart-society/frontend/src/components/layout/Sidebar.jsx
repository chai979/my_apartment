import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Home,
  Users,
  MessageSquareWarning,
  CreditCard,
  UserRoundCheck,
  Building2,
  Megaphone,
  UsersRound,
  Car,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "My Home",
    path: "/profile",
    icon: Home,
  },
  {
    name: "Residents",
    path: "/residents",
    icon: Users,
  },
  {
    name: "Complaints",
    path: "/complaints",
    icon: MessageSquareWarning,
  },
  {
    name: "Payments",
    path: "/payments",
    icon: CreditCard,
  },
  {
    name: "Visitors",
    path: "/visitors",
    icon: UserRoundCheck,
  },
  {
    name: "Facilities",
    path: "/facilities",
    icon: Building2,
  },
  {
    name: "Notices",
    path: "/notices",
    icon: Megaphone,
  },
  {
    name: "Community",
    path: "/notices",
    icon: UsersRound,
  },
  {
    name: "Parking",
    path: "/profile",
    icon: Car,
  },
  {
    name: "Security",
    path: "/profile",
    icon: ShieldCheck,
  },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo-section">
        <div className="logo-icon">
          <Building2 size={27} />
        </div>

        <div>
          <h2>SMART</h2>
          <h3>SOCIETY</h3>
          <span>Better Living. Together.</span>
        </div>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="promo-card">
          <div className="promo-icon">
            <Building2 size={30} />
          </div>

          <h3>Smart Living</h3>
          <h3>Made Simple</h3>

          <p>
            Manage your apartment society from one powerful platform.
          </p>

          <button>Explore Features →</button>
        </div>

        <div className="help">
          <HelpCircle size={18} />
          <span>Help & Support</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;