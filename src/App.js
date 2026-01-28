import { useState } from "react";
import Sidebar from "./components/Sidebar";
import HeaderTabs from "./components/HeaderTabs";
import PackageTabs from "./components/PackageTabs";
import SearchFilters from "./components/SearchFilters";
import RouteInfo from "./components/RouteInfo";
import FareSummary from "./components/FareSummary";
import FlightList from "./components/FlightList";
import "./App.css";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="app">
      <HeaderTabs toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="content">
        {sidebarOpen && <Sidebar />}

        <div className="main">
          <PackageTabs />
          <SearchFilters />
          <RouteInfo />
          <FareSummary />
          <FlightList />
        </div>
      </div>
    </div>
  );
}

export default App;

