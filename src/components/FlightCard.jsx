import { FaSuitcase } from "react-icons/fa";

const FlightCard = ({ flight }) => {
  return (
    <div className={`flight-card ${flight.selected ? "selected" : ""}`}>
      <div className="flight-top">
        <div className="airline">
          <img src={flight.logo} alt="" />
          <div>
            <b>{flight.airline}</b>
            <small>{flight.flightNo}</small>
          </div>
        </div>

        <div className="time">
          <b>{flight.depart}</b>
          <span>{flight.from}</span>
        </div>

        <div className="duration">
          {flight.duration}
        </div>

        <div className="time">
          <b>{flight.arrive}</b>
          <span>{flight.to}</span>
        </div>
      </div>

      <div className="flight-bottom">
        <span><FaSuitcase /> Hand Baggage - 7 Kg</span>
        <span>Refundable</span>
        <b>₹{flight.price}</b>
      </div>
    </div>
  );
};

export default FlightCard;


