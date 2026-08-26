import {
  Bell,
  MessageSquare,
  ChevronDown,
  User,
} from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="top-tabs">
        <button className="tab active">Overview</button>
        <button className="tab">Activity</button>
        <button className="tab">Calendar</button>
        <button className="tab">Reports</button>
      </div>

      <div className="header-right">
        <button className="header-icon notification">
          <Bell size={20} />
          <span>3</span>
        </button>

        <button className="header-icon">
          <MessageSquare size={20} />
        </button>

        <div className="profile">
          <div className="profile-avatar">
            <User size={22} />
          </div>

          <div className="profile-info">
            <strong>Arjun Mehta</strong>
            <small>Flat A-1203</small>
          </div>

          <ChevronDown size={17} />
        </div>
      </div>
    </header>
  );
}

export default Header;