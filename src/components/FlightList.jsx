import { departureFlights, returnFlights } from "../data/flights";
import FlightCard from "./FlightCard";

const FlightList = () => {
  return (
    <div className="flight-list">
      <div>
        <h4>Departure Flights</h4>
        {departureFlights.map((f, i) => (
          <FlightCard key={i} flight={f} />
        ))}
      </div>

      <div>
        <h4>Return Flights</h4>
        {returnFlights.map((f, i) => (
          <FlightCard key={i} flight={f} />
        ))}
      </div>
    </div>
  );
};

export default FlightList;

;

