import { FaSearch } from "react-icons/fa";

const SearchFilters = () => {
  return (
    <div className="search-filters">
 
      <div className="filter-row">
        <div className="input-box large">
          <label>Destination</label>
          <input type="text" placeholder="City" />
        </div>

        <div className="input-box">
          <label>Trip start date</label>
          <input type="text" value="Tue, Mar 12" readOnly />
        </div>

        <div className="input-box">
          <label>No.of Passengers</label>
          <select>
            <option>2 Adults, 2 Children</option>
            <option>1 Adult</option>
            <option>2 Adults</option>
          </select>
        </div>

        <button className="search-icon-btn">
          <FaSearch />
        </button>
      </div>

     
      <div className="filter-row bottom">
        <div className="hotel-standard">
          <span>Hotel Standard</span>
          <button>3★</button>
          <button>4★</button>
          <button className="active">5★</button>
        </div>

        <div className="addons">
          <label>
            <input type="checkbox" readOnly /> Add Lunch
          </label>
          <label>
            <input type="checkbox" /> Add Dinner
          </label>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;

