import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";

import Dashboard from "./pages/Dashboard";
import Residents from "./pages/Residents";
import Complaints from "./pages/Complaints";
import Payments from "./pages/Payments";
import Visitors from "./pages/Visitors";
import Facilities from "./pages/Facilities";
import Notices from "./pages/Notices";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Sidebar />

        <main className="main-content">
          <Header />

          <div className="page-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/residents" element={<Residents />} />
              <Route path="/complaints" element={<Complaints />} />
              <Route path="/payments" element={<Payments />} />
              <Route path="/visitors" element={<Visitors />} />
              <Route path="/facilities" element={<Facilities />} />
              <Route path="/notices" element={<Notices />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;