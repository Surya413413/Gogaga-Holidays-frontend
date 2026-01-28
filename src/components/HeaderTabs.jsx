import { FaFilter, FaMapMarkerAlt, FaBell, FaChevronDown } from "react-icons/fa";
import { FaBars } from "react-icons/fa";

const HeaderTabs = ({ toggleSidebar }) => (
  <div className="header-container">
   <div className="header-left">
     
      <h2 className="logo">
        go<span className="g-color">g</span>a
        <span className="g-color">g</span>a
      </h2>
       <FaBars className="menu-icon" onClick={toggleSidebar} />
    </div>

     {/* Right: Icons + Profile  */}
    <div className="header-right">
      <div className="icon-box green">
        <FaFilter />
        <span className="count">520</span>
      </div>

      <div className="icon-box blue">
        <FaMapMarkerAlt />
        <span className="count">1</span>
      </div>

      <div className="icon-box red">
        <FaBell />
        <span className="count">15</span>
      </div>

      <div className="profile">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLCuJ2AmHB2rjdIXmuIRy19xgGV_o898CS8Q&s"
          alt="profile"
        />
        <span>Banavath Suresh</span>
        <FaChevronDown />
      </div>
    </div>
  </div>
);

export default HeaderTabs;

