import {
  FaHome,
  FaFunnelDollar,
  FaSuitcase,
  FaCloud,
  FaTicketAlt,
  FaFileInvoice,
  FaChartBar,
  FaHeadset,
  FaCog,
  FaCogs,
  FaUsersCog,
  FaBox,
  FaUserFriends,
  FaHandshake,
  FaTruck
} from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="sidebar">
      {/* MENU */}
      <p className="section-title">MENU</p>
      <ul className="menu-list">
        <li><FaHome /> Dashboard</li>

        <li className="has-badge">
          <span><FaFunnelDollar /> Leads</span>
          <span className="badge">30434</span>
        </li>

        <li className="has-arrow">
          <span><FaSuitcase /> Itineraries</span>
          <FaChevronRight />
        </li>

        <li><FaCloud /> Google Reviews</li>

        <li className="has-arrow">
          <span><FaTicketAlt /> Vouchers</span>
          <FaChevronRight />
        </li>

        <li className="has-arrow">
          <span><FaFileInvoice /> Accounts</span>
          <FaChevronRight />
        </li>

        <li className="has-arrow">
          <span><FaChartBar /> Reports</span>
          <FaChevronRight />
        </li>

        <li><FaHeadset /> Customer Support</li>
      </ul>

      {/* USER CONTROL */}
      <p className="section-title">USER CONTROL</p>
      <ul className="menu-list">
        <li className="has-arrow">
          <span><FaCog /> User Settings</span>
          <FaChevronRight />
        </li>

        <li className="has-arrow">
          <span><FaCogs /> Masters Settings</span>
          <FaChevronRight />
        </li>

        <li className="has-arrow">
          <span><FaUsersCog /> HRM</span>
          <FaChevronRight />
        </li>

        <li className="has-arrow">
          <span><FaBox /> Assets Management</span>
          <FaChevronRight />
        </li>
      </ul>

      {/* PARTICIPANTS */}
      <p className="section-title">PARTICIPANTS</p>
      <ul className="menu-list">
        <li className="has-arrow">
          <span><FaUserFriends /> Itinerary Customers</span>
          <FaChevronRight />
        </li>

        <li className="has-arrow">
          <span><FaHandshake /> Partners</span>
          <FaChevronRight />
        </li>

        <li className="has-arrow">
          <span><FaTruck /> Suppliers</span>
          <FaChevronRight />
        </li>
      </ul>

      <p className="section-title">MISCELLANEOUS</p>
    </div>
  );
};

export default Sidebar;


