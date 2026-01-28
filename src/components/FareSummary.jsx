const FareSummary = () => {
  return (
    <div className="fare-summary-bar">
      <div>
        <small>Departure - Air India</small>
        <h4>11:30 → 18:55</h4>
        <p>₹105,300.00</p>
      </div>

      <div>
        <small>Return - Air India</small>
        <h4>00:50 → 01:55</h4>
        <p>₹105,300.00</p>
      </div>

      <div className="fare-total">
        <small>for 2 adult, 2 children</small>
        <h3>₹210,600.00</h3>
        <span>Total Round fare</span>
      </div>
    </div>
  );
};

export default FareSummary;


